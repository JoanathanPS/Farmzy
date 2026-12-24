/** Small needs join an order for the same crop and town when the days are close enough. */
export const POOL_DAYS = 2;

type Need = { crop: string; town: string; needInDays: number };
type Amounts = { parts: readonly { kg: number }[]; offers: readonly { kg: number }[] };

const sum = (rows: readonly { kg: number }[]) => rows.reduce((total, row) => total + row.kg, 0);

export function amounts({ parts, offers }: Amounts) {
  const askedKg = sum(parts);
  const suppliedKg = sum(offers);
  return { askedKg, suppliedKg, leftKg: Math.max(0, askedKg - suppliedKg) };
}

export function findPool<T extends Need>(need: Need, orders: readonly T[]): T | undefined {
  return orders
    .filter(
      (o) => o.crop === need.crop && o.town === need.town && Math.abs(o.needInDays - need.needInDays) <= POOL_DAYS,
    )
    .sort((a, b) => Math.abs(a.needInDays - need.needInDays) - Math.abs(b.needInDays - need.needInDays))[0];
}
