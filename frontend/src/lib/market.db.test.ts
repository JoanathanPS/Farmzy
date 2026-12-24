// Runs against the real database with throwaway visitors, then deletes them. Use: npm run test:db
import { randomUUID } from "node:crypto";
import { inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { getDb } from "@/db";
import { visitors } from "@/db/schema";
import * as market from "./market";
import { buildReceipt } from "./receipt";

const db = getDb();
const ann = randomUUID();
const bob = randomUUID();
const need = { crop: "tomato", town: "Kanchipuram", needInDays: 10, buyer: "Hostel", kg: 40 } as const;
const orderFor = async (visitor: string | null, id: number) =>
  (await market.loadOrders(db, visitor)).find((o) => o.id === id);

beforeAll(async () => {
  await market.addVisitor(db, ann);
  await market.addVisitor(db, bob);
});

afterAll(async () => {
  await db.delete(visitors).where(inArray(visitors.id, [ann, bob]));
  await (db as unknown as { $client: { end(): Promise<void> } }).$client.end();
});

describe("the market", { timeout: 30_000 }, () => {
  let demandId = 0;
  let offerId = 0;

  it("turns three small needs into one order", async () => {
    const first = await market.change(db, ann, (tx) => market.addNeed(tx, ann, need));
    demandId = first.demandId;
    expect(first.joined).toBe(false);
    for (const kg of [120, 25]) {
      const next = await market.change(db, ann, (tx) => market.addNeed(tx, ann, { ...need, kg }));
      expect(next).toEqual({ demandId, joined: true });
    }
    expect(await orderFor(ann, demandId)).toMatchObject({ askedKg: 185, suppliedKg: 0, leftKg: 185 });
  });

  it("hides one visitor's order from everyone else", async () => {
    expect(await orderFor(bob, demandId)).toBeUndefined();
    expect(await orderFor(null, demandId)).toBeUndefined();
    await expect(market.change(db, bob, (tx) => market.offerKg(tx, bob, demandId, 10))).rejects.toThrow("no longer here");
  });

  it("never sells more than the order, even when two offers arrive together", async () => {
    await expect(market.change(db, ann, (tx) => market.offerKg(tx, ann, demandId, 186))).rejects.toThrow("Only 185 kg");
    const both = await Promise.allSettled([
      market.change(db, ann, (tx) => market.offerKg(tx, ann, demandId, 100)),
      market.change(db, ann, (tx) => market.offerKg(tx, ann, demandId, 100)),
    ]);
    expect(both.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const order = await orderFor(ann, demandId);
    expect(order).toMatchObject({ suppliedKg: 100, leftKg: 85 });
    offerId = order!.offers[0].id;
  });

  it("stops another visitor from changing the offer", async () => {
    for (const attempt of [
      () => market.change(db, bob, (tx) => market.chooseMeet(tx, bob, offerId, "farm")),
      () => market.change(db, bob, (tx) => market.agree(tx, bob, offerId, "farmer")),
      () => market.change(db, bob, (tx) => market.setHelperShare(tx, bob, offerId, 500)),
    ]) {
      await expect(attempt()).rejects.toThrow("no longer here");
    }
  });

  it("asks both sides again when the helper changes their share", async () => {
    await expect(market.change(db, ann, (tx) => market.agree(tx, ann, offerId, "farmer"))).rejects.toThrow("where to meet");
    await market.change(db, ann, (tx) => market.chooseMeet(tx, ann, offerId, "farm"));
    await market.change(db, ann, (tx) => market.agree(tx, ann, offerId, "farmer"));
    await market.change(db, ann, (tx) => market.setHelperShare(tx, ann, offerId, 300));
    const offer = (await orderFor(ann, demandId))!.offers[0];
    expect(offer.meet).toMatchObject({ farmerOk: false, buyerOk: false });
    expect(offer.split).toEqual({ farmer: 2400, transport: 800, helper: 300, farmzy: 50 });
    expect(buildReceipt(offer.split).totalPaise).toBe(3550);
  });

  it("locks the sale once both sides agree", async () => {
    await market.change(db, ann, (tx) => market.agree(tx, ann, offerId, "farmer"));
    expect((await orderFor(ann, demandId))!.offers[0].status).toBe("offered");
    await market.change(db, ann, (tx) => market.agree(tx, ann, offerId, "buyer"));
    expect((await orderFor(ann, demandId))!.offers[0].status).toBe("agreed");
    await expect(market.change(db, ann, (tx) => market.setHelperShare(tx, ann, offerId, 900))).rejects.toThrow("already agreed");
    await market.change(db, ann, (tx) => market.undoOffer(tx, ann, demandId));
    expect((await orderFor(ann, demandId))!.offers).toHaveLength(1);
  });

  it("keeps leftovers and requests private to the visitor", async () => {
    await market.change(db, ann, (tx) => market.addLeftover(tx, ann, { crop: "okra", kg: 7, pricePaise: 900, sellInHours: 2 }));
    const mine = (await market.loadLeftovers(db, ann)).find((l) => l.mine)!;
    expect((await market.loadLeftovers(db, ann))[0].id).toBe(mine.id);
    expect((await market.loadLeftovers(db, bob)).some((l) => l.id === mine.id)).toBe(false);
    await expect(market.change(db, bob, (tx) => market.askForLeftover(tx, bob, mine.id))).rejects.toThrow("no longer here");
  });
});
