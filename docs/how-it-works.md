# How the market works

## One sale

1. **A buyer asks.** They give a crop, a weight, a town and a day.
2. **Orders join up.** A new need joins an order for the same crop and town if the days are at most 2 apart. Otherwise it starts a new order.
3. **Farms answer.** The farmer sees the nearest orders first and chooses how much to supply. Several farms can share one order.
4. **They choose where to meet:** at the farm, at a market or by phone.
5. **A helper can join.** Their share for each kg goes on the bill. Changing it asks both sides to agree again.
6. **Both sides agree.** Only then is the bill locked.

## Rules the code keeps

| Rule | Where |
|---|---|
| Farms can't supply more than the order, even if two offers arrive together | `change` and `offerKg` in `src/lib/market.ts` |
| Nobody can see or change another visitor's data | `visibleTo` and `openOffer` in `src/lib/market.ts` |
| An agreed sale can't change | `openOffer` in `src/lib/market.ts` |
| The lines on a bill always add up to what the buyer pays | `src/lib/receipt.ts` |
| Every form is checked again on the server | `src/app/(market)/actions.ts` |

Money is stored in whole paise, so there are no rounding errors. Farmzy's ₹0.50 for each kg is shown on the bill, but nothing is collected.

`npm test` and `npm run test:db` check these rules.

## Visitors

The example farms and orders belong to nobody, so everyone sees them. The first time someone changes something, their browser gets a random ID in a cookie that page scripts can't read. Their rows carry that ID, and are deleted a day later, when the next new visitor arrives. *Start over* deletes them straight away.

Each visitor can add up to 60 rows, and the demo holds up to 5,000 visitors at once.

## Data

| Table | Holds |
|---|---|
| `visitors` | A random ID and when it expires |
| `places` | Farms |
| `demands` | Bulk orders: crop, town, day and prices |
| `demand_parts` | Each buyer's share of an order |
| `offers` | How much a farm will supply |
| `meets` | Where they meet, and who has agreed |
| `receipt_lines` | The bill: farmer, transport, helper and Farmzy |
| `leftovers`, `leftover_asks` | Extra crop, and who asked to meet about it |

The tables are defined in `src/db/schema.ts`. After changing them, run `npx drizzle-kit generate` and then `npm run db:migrate`.

## Not in this version

Accounts, payments, delivery, photos, buyer checks, WhatsApp messages and soil sensors.
