"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, type Tx } from "@/db";
import { BUYERS, CROP_KEYS, TOWN_KEYS } from "@/lib/crops";
import * as market from "@/lib/market";
import { ensureVisitor, forgetVisitor } from "@/lib/visitor";

export type FormState = { error?: string };

// Every action checks its own input: anyone can post to these, not only our forms.
function whole(form: FormData, name: string, min: number, max: number, label: string) {
  const raw = form.get(name);
  const value = typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : NaN;
  if (!(value >= min && value <= max)) throw new market.MarketError(`${label} must be a whole number from ${min} to ${max}.`);
  return value;
}

function choice<T extends string>(form: FormData, name: string, options: readonly T[], label: string): T {
  const value = form.get(name);
  const found = options.find((o) => o === value);
  if (!found) throw new market.MarketError(`Choose ${label}.`);
  return found;
}

const id = (form: FormData, name: string) => whole(form, name, 1, 999_999, "The order number");

async function save<T>(run: (tx: Tx, visitor: string) => Promise<T>): Promise<{ error: string } | { value: T }> {
  try {
    const visitor = await ensureVisitor();
    return { value: await market.change(getDb(), visitor, (tx) => run(tx, visitor)) };
  } catch (error) {
    if (error instanceof market.MarketError) return { error: error.message };
    console.error(error);
    return { error: "That didn’t save. Check your connection and try again." };
  }
}

async function saveHere(run: (tx: Tx, visitor: string) => Promise<unknown>): Promise<FormState> {
  const result = await save(run);
  if ("error" in result) return result;
  refresh();
  return {};
}

export async function addNeed(_: FormState, form: FormData): Promise<FormState> {
  const result = await save((tx, visitor) =>
    market.addNeed(tx, visitor, {
      crop: choice(form, "crop", CROP_KEYS, "a crop"),
      town: choice(form, "town", TOWN_KEYS, "a town"),
      buyer: choice(form, "buyer", BUYERS, "who it’s for"),
      kg: whole(form, "kg", 1, 1000, "Weight"),
      needInDays: whole(form, "days", 1, 14, "Days"),
    }),
  );
  if ("error" in result) return result;
  redirect(`/demand/${result.value.demandId}?${result.value.joined ? "joined" : "started"}`);
}

export async function offerKg(_: FormState, form: FormData) {
  return saveHere((tx, visitor) => market.offerKg(tx, visitor, id(form, "demand"), whole(form, "kg", 1, 100_000, "Weight")));
}

export async function declineOrder(_: FormState, form: FormData) {
  return saveHere((tx, visitor) => market.declineOrder(tx, visitor, id(form, "demand")));
}

export async function undoOffer(_: FormState, form: FormData) {
  return saveHere((tx, visitor) => market.undoOffer(tx, visitor, id(form, "demand")));
}

export async function chooseMeet(_: FormState, form: FormData) {
  return saveHere((tx, visitor) =>
    market.chooseMeet(tx, visitor, id(form, "offer"), choice(form, "where", ["farm", "market", "phone"], "where to meet")),
  );
}

export async function agree(_: FormState, form: FormData) {
  return saveHere((tx, visitor) =>
    market.agree(tx, visitor, id(form, "offer"), choice(form, "side", ["farmer", "buyer"], "a side")),
  );
}

export async function setHelperShare(_: FormState, form: FormData) {
  return saveHere((tx, visitor) =>
    market.setHelperShare(
      tx,
      visitor,
      id(form, "offer"),
      whole(form, "rupees", 0, market.MAX_HELPER_PAISE / 100, "The share") * 100,
    ),
  );
}

export async function addLeftover(_: FormState, form: FormData) {
  return saveHere((tx, visitor) =>
    market.addLeftover(tx, visitor, {
      crop: choice(form, "crop", CROP_KEYS, "a crop"),
      kg: whole(form, "kg", 1, 1000, "Weight"),
      pricePaise: whole(form, "rupees", 1, 200, "Price") * 100,
      sellInHours: whole(form, "hours", 1, 72, "Hours"),
    }),
  );
}

export async function askForLeftover(_: FormState, form: FormData) {
  return saveHere((tx, visitor) => market.askForLeftover(tx, visitor, id(form, "leftover")));
}

export async function startOver() {
  await forgetVisitor();
  refresh();
}
