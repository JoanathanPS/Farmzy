/**
 * The open bill: what one kilogram costs the buyer and who receives each part.
 * All money is whole paise, so the lines always add up exactly.
 */

export type ReceiptRole = "farmer" | "transport" | "helper" | "farmzy";

export type ReceiptLine = { role: ReceiptRole; label: string; paise: number };

export type PriceSplit = Record<ReceiptRole, number>;

/** Shown on every example bill. Nothing is collected in this version. */
export const FARMZY_FEE_PAISE = 50;

/** Farmer's share of the shop price for tomato, from RBI Working Paper 08/2024. */
export const RBI_TOMATO_FARMER_SHARE = 0.33;

const LABELS: Record<ReceiptRole, string> = {
  farmer: "Farmer",
  transport: "Transport",
  helper: "Helper (middleman)",
  farmzy: "Farmzy",
};

const ORDER: ReceiptRole[] = ["farmer", "transport", "helper", "farmzy"];

export function buildReceipt(split: PriceSplit) {
  const lines: ReceiptLine[] = ORDER.map((role) => {
    const paise = split[role];
    if (!Number.isSafeInteger(paise) || paise < 0) {
      throw new RangeError(`${role} must be a whole, non-negative number of paise`);
    }
    return { role, label: LABELS[role], paise };
  });
  const totalPaise = lines.reduce((sum, line) => sum + line.paise, 0);
  return {
    lines,
    totalPaise,
    farmerShare: totalPaise === 0 ? 0 : split.farmer / totalPaise,
  };
}

export function orderTotalPaise(perKgPaise: number, kg: number) {
  if (!Number.isSafeInteger(kg) || kg < 0) {
    throw new RangeError("kg must be a whole, non-negative number");
  }
  return perKgPaise * kg;
}

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
});

export function formatRupees(paise: number) {
  return rupees.format(paise / 100);
}
