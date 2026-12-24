import { and, eq, isNull, lt, or, sql, type AnyColumn } from "drizzle-orm";
import type { Db, Tx } from "@/db";
import {
  demandParts,
  demands,
  leftoverAsks,
  leftovers,
  meets,
  offers,
  places,
  receiptLines,
  visitors,
} from "@/db/schema";
import { CROPS, TOWNS, type Buyer, type Crop, type Town } from "./crops";
import { amounts, findPool } from "./pooling";
import { FARMZY_FEE_PAISE, type PriceSplit } from "./receipt";

/** The farm a visitor plays when they open the farmer's screen. */
export const DEMO_PLACE_ID = 1;
export const MAX_HELPER_PAISE = 1500;
const MAX_ROWS = 60;
const MAX_VISITORS = 5000;

/** A problem the person can fix, written for them. */
export class MarketError extends Error {}

type Reader = Db | Tx;
export type Where = (typeof meets.$inferSelect)["where"];
export type Side = "farmer" | "buyer";

/** Example rows, plus this visitor's own. Never anyone else's. */
const visibleTo = (column: AnyColumn, visitor: string | null) =>
  visitor ? or(isNull(column), eq(column, visitor)) : isNull(column);

export async function loadOrders(db: Reader, visitor: string | null) {
  const demandRows = await db.select().from(demands).where(visibleTo(demands.visitorId, visitor)).orderBy(demands.needInDays, demands.id);
  const partRows = await db.select().from(demandParts).where(visibleTo(demandParts.visitorId, visitor)).orderBy(demandParts.id);
  const offerRows = await db
    .select({ offer: offers, place: places, meet: meets })
    .from(offers)
    .innerJoin(places, eq(places.id, offers.placeId))
    .leftJoin(meets, eq(meets.offerId, offers.id))
    .where(visibleTo(offers.visitorId, visitor))
    .orderBy(offers.id);
  const lineRows = await db.select().from(receiptLines).where(visibleTo(receiptLines.visitorId, visitor));

  return demandRows.map((demand) => {
    const parts = partRows
      .filter((p) => p.demandId === demand.id)
      .map((p) => ({ id: p.id, buyer: p.buyer, kg: p.kg, mine: p.visitorId !== null }));
    const all = offerRows
      .filter((o) => o.offer.demandId === demand.id)
      .map(({ offer, place, meet }) => {
        const share = (role: (typeof lineRows)[number]["role"]) =>
          lineRows.find((l) => l.offerId === offer.id && l.role === role)?.paise;
        const split: PriceSplit = {
          farmer: share("farmer") ?? demand.pricePaise,
          transport: share("transport") ?? demand.transportPaise,
          helper: share("helper") ?? 0,
          farmzy: share("farmzy") ?? FARMZY_FEE_PAISE,
        };
        return { id: offer.id, kg: offer.kg, status: offer.status, mine: offer.visitorId !== null, place, meet, split };
      });
    const supplied = all.filter((o) => o.status !== "declined");
    return {
      ...demand,
      parts,
      offers: supplied,
      declined: all.some((o) => o.mine && o.status === "declined"),
      ...amounts({ parts, offers: supplied }),
    };
  });
}

export type Order = Awaited<ReturnType<typeof loadOrders>>[number];
export type Offer = Order["offers"][number];

export async function loadLeftovers(db: Reader, visitor: string | null, placeId?: number) {
  const rows = await db
    .select({ leftover: leftovers, place: places })
    .from(leftovers)
    .innerJoin(places, eq(places.id, leftovers.placeId))
    .where(and(visibleTo(leftovers.visitorId, visitor), placeId ? eq(leftovers.placeId, placeId) : undefined))
    .orderBy(leftovers.sellInHours, leftovers.id);
  const asks = visitor ? await db.select().from(leftoverAsks).where(eq(leftoverAsks.visitorId, visitor)) : [];
  return rows.map(({ leftover, place }) => ({
    ...leftover,
    place,
    mine: leftover.visitorId !== null,
    asked: asks.some((a) => a.leftoverId === leftover.id),
  }));
}

export type Leftover = Awaited<ReturnType<typeof loadLeftovers>>[number];

export async function loadPlace(db: Reader, slug: string) {
  return (await db.select().from(places).where(eq(places.slug, slug)))[0];
}

/** Adds a visitor, and clears out the ones whose day is over. */
export async function addVisitor(db: Db, id: string) {
  await db.delete(visitors).where(lt(visitors.expiresAt, sql`now()`));
  if ((await db.$count(visitors)) >= MAX_VISITORS) throw new MarketError("The demo is full right now. Please try again later.");
  await db.insert(visitors).values({ id });
}

/** Runs one change. Changes by the same visitor wait for each other, so two at once can't oversell an order. */
export async function change<T>(db: Db, visitor: string, run: (tx: Tx) => Promise<T>): Promise<T> {
  return db.transaction(async (tx) => {
    const [found] = await tx.select().from(visitors).where(eq(visitors.id, visitor)).for("update");
    if (!found) throw new MarketError("Your demo has expired. Reload the page to start again.");
    return run(tx);
  });
}

async function checkRoom(tx: Tx, visitor: string) {
  const used =
    (await tx.$count(demandParts, eq(demandParts.visitorId, visitor))) +
    (await tx.$count(offers, eq(offers.visitorId, visitor))) +
    (await tx.$count(leftovers, eq(leftovers.visitorId, visitor)));
  if (used >= MAX_ROWS) throw new MarketError("That’s the limit for one demo. Choose Start over to clear it.");
}

export async function addNeed(
  tx: Tx,
  visitor: string,
  need: { crop: Crop; town: Town; needInDays: number; buyer: Buyer; kg: number },
) {
  await checkRoom(tx, visitor);
  let demandId = findPool(need, await loadOrders(tx, visitor))?.id;
  const joined = demandId !== undefined;
  if (demandId === undefined) {
    const [created] = await tx
      .insert(demands)
      .values({
        visitorId: visitor,
        crop: need.crop,
        town: need.town,
        km: TOWNS[need.town].km,
        needInDays: need.needInDays,
        pricePaise: CROPS[need.crop].pricePaise,
        transportPaise: TOWNS[need.town].transportPaise,
      })
      .returning({ id: demands.id });
    demandId = created.id;
  }
  await tx.insert(demandParts).values({ visitorId: visitor, demandId, buyer: need.buyer, kg: need.kg });
  return { demandId, joined };
}

export async function offerKg(tx: Tx, visitor: string, demandId: number, kg: number) {
  const order = (await loadOrders(tx, visitor)).find((o) => o.id === demandId);
  if (!order) throw new MarketError("That order is no longer here.");
  if (order.offers.some((o) => o.mine)) throw new MarketError("You already said yes to this order.");
  if (kg > order.leftKg) {
    throw new MarketError(order.leftKg ? `Only ${order.leftKg} kg is still needed.` : "This order is already full.");
  }
  await checkRoom(tx, visitor);
  const [offer] = await tx
    .insert(offers)
    .values({ visitorId: visitor, demandId, placeId: DEMO_PLACE_ID, kg })
    .onConflictDoUpdate({
      target: [offers.visitorId, offers.demandId, offers.placeId],
      set: { kg, status: "offered" },
    })
    .returning({ id: offers.id });
  return offer.id;
}

export async function declineOrder(tx: Tx, visitor: string, demandId: number) {
  const order = (await loadOrders(tx, visitor)).find((o) => o.id === demandId);
  if (!order) throw new MarketError("That order is no longer here.");
  await checkRoom(tx, visitor);
  await tx
    .insert(offers)
    .values({ visitorId: visitor, demandId, placeId: DEMO_PLACE_ID, kg: 0, status: "declined" })
    .onConflictDoNothing();
}

async function openOffer(tx: Tx, visitor: string, offerId: number) {
  const [row] = await tx
    .select({ offer: offers, demand: demands, meet: meets })
    .from(offers)
    .innerJoin(demands, eq(demands.id, offers.demandId))
    .leftJoin(meets, eq(meets.offerId, offers.id))
    .where(and(eq(offers.id, offerId), eq(offers.visitorId, visitor)));
  if (!row) throw new MarketError("That offer is no longer here.");
  if (row.offer.status === "agreed") throw new MarketError("Both sides already agreed, so this can’t change.");
  return row;
}

/** Takes back a yes or a no, any time before both sides agree. */
export async function undoOffer(tx: Tx, visitor: string, demandId: number) {
  await tx
    .delete(offers)
    .where(
      and(
        eq(offers.visitorId, visitor),
        eq(offers.demandId, demandId),
        eq(offers.placeId, DEMO_PLACE_ID),
        sql`${offers.status} <> 'agreed'`,
      ),
    );
}

export async function chooseMeet(tx: Tx, visitor: string, offerId: number, where: Where) {
  const { demand } = await openOffer(tx, visitor, offerId);
  await tx
    .insert(meets)
    .values({ offerId, visitorId: visitor, where })
    .onConflictDoUpdate({ target: meets.offerId, set: { where, farmerOk: false, buyerOk: false } });
  await tx
    .insert(receiptLines)
    .values([
      { visitorId: visitor, offerId, role: "farmer", paise: demand.pricePaise },
      { visitorId: visitor, offerId, role: "transport", paise: demand.transportPaise },
      { visitorId: visitor, offerId, role: "farmzy", paise: FARMZY_FEE_PAISE },
    ])
    .onConflictDoNothing();
}

/** A helper's cut is on the bill before anyone agrees. Changing it asks both sides again. */
export async function setHelperShare(tx: Tx, visitor: string, offerId: number, paise: number) {
  const { meet } = await openOffer(tx, visitor, offerId);
  if (!meet) throw new MarketError("The farmer hasn’t chosen where to meet yet.");
  await tx.delete(receiptLines).where(and(eq(receiptLines.offerId, offerId), eq(receiptLines.role, "helper")));
  if (paise > 0) await tx.insert(receiptLines).values({ visitorId: visitor, offerId, role: "helper", paise });
  await tx.update(meets).set({ farmerOk: false, buyerOk: false }).where(eq(meets.offerId, offerId));
}

export async function agree(tx: Tx, visitor: string, offerId: number, side: Side) {
  const { meet } = await openOffer(tx, visitor, offerId);
  if (!meet) throw new MarketError("Choose where to meet first.");
  const farmerOk = meet.farmerOk || side === "farmer";
  const buyerOk = meet.buyerOk || side === "buyer";
  await tx.update(meets).set({ farmerOk, buyerOk }).where(eq(meets.offerId, offerId));
  if (farmerOk && buyerOk) await tx.update(offers).set({ status: "agreed" }).where(eq(offers.id, offerId));
}

export async function addLeftover(
  tx: Tx,
  visitor: string,
  row: { crop: Crop; kg: number; pricePaise: number; sellInHours: number },
) {
  await checkRoom(tx, visitor);
  await tx.insert(leftovers).values({ visitorId: visitor, placeId: DEMO_PLACE_ID, ...row });
}

export async function askForLeftover(tx: Tx, visitor: string, leftoverId: number) {
  const [row] = await tx
    .select({ id: leftovers.id })
    .from(leftovers)
    .where(and(eq(leftovers.id, leftoverId), visibleTo(leftovers.visitorId, visitor)));
  if (!row) throw new MarketError("That crop is no longer here.");
  await tx.insert(leftoverAsks).values({ leftoverId, visitorId: visitor }).onConflictDoNothing();
}
