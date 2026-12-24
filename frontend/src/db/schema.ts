import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  smallint,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * Example rows have no visitor and everyone can read them.
 * Whatever a visitor adds carries their id, is shown only to them, and is deleted with them after a day.
 */
export const visitors = pgTable(
  "visitors",
  {
    id: uuid().primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true })
      .notNull()
      .default(sql`now() + interval '1 day'`),
  },
  (t) => [index("visitors_expires_at_idx").on(t.expiresAt)],
);

const visitorId = () => uuid("visitor_id").references(() => visitors.id, { onDelete: "cascade" });

export const places = pgTable("places", {
  id: integer().primaryKey(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  town: text().notNull(),
  about: text().notNull(),
  crops: text().array().notNull(),
  meetAt: text("meet_at").notNull(),
});

export const demands = pgTable(
  "demands",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    visitorId: visitorId(),
    crop: text().notNull(),
    town: text().notNull(),
    km: smallint().notNull(),
    needInDays: smallint("need_in_days").notNull(),
    /** What the farmer gets for each kg. */
    pricePaise: integer("price_paise").notNull(),
    transportPaise: integer("transport_paise").notNull(),
  },
  (t) => [
    index("demands_visitor_id_idx").on(t.visitorId),
    check("demands_price", sql`${t.pricePaise} > 0 and ${t.transportPaise} >= 0`),
    check("demands_need_in_days", sql`${t.needInDays} between 1 and 14`),
  ],
);

export const demandParts = pgTable(
  "demand_parts",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    visitorId: visitorId(),
    demandId: integer("demand_id")
      .notNull()
      .references(() => demands.id, { onDelete: "cascade" }),
    buyer: text().notNull(),
    kg: integer().notNull(),
  },
  (t) => [
    index("demand_parts_demand_id_idx").on(t.demandId),
    index("demand_parts_visitor_id_idx").on(t.visitorId),
    check("demand_parts_kg", sql`${t.kg} between 1 and 1000`),
  ],
);

export const offerStatus = pgEnum("offer_status", ["offered", "agreed", "declined"]);

export const offers = pgTable(
  "offers",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    visitorId: visitorId(),
    demandId: integer("demand_id")
      .notNull()
      .references(() => demands.id, { onDelete: "cascade" }),
    placeId: integer("place_id")
      .notNull()
      .references(() => places.id),
    kg: integer().notNull(),
    status: offerStatus().notNull().default("offered"),
  },
  (t) => [
    unique("offers_one_per_farm").on(t.visitorId, t.demandId, t.placeId),
    index("offers_demand_id_idx").on(t.demandId),
    index("offers_place_id_idx").on(t.placeId),
    check("offers_kg", sql`(${t.status} = 'declined' and ${t.kg} = 0) or (${t.status} <> 'declined' and ${t.kg} > 0)`),
  ],
);

export const meetWhere = pgEnum("meet_where", ["farm", "market", "phone"]);

export const meets = pgTable(
  "meets",
  {
    offerId: integer("offer_id")
      .primaryKey()
      .references(() => offers.id, { onDelete: "cascade" }),
    visitorId: visitorId(),
    where: meetWhere().notNull(),
    farmerOk: boolean("farmer_ok").notNull().default(false),
    buyerOk: boolean("buyer_ok").notNull().default(false),
  },
  (t) => [index("meets_visitor_id_idx").on(t.visitorId)],
);

export const receiptRole = pgEnum("receipt_role", ["farmer", "transport", "helper", "farmzy"]);

export const receiptLines = pgTable(
  "receipt_lines",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    visitorId: visitorId(),
    offerId: integer("offer_id")
      .notNull()
      .references(() => offers.id, { onDelete: "cascade" }),
    role: receiptRole().notNull(),
    /** For each kg, in whole paise. */
    paise: integer().notNull(),
  },
  (t) => [
    unique("receipt_lines_one_per_role").on(t.offerId, t.role),
    index("receipt_lines_visitor_id_idx").on(t.visitorId),
    check("receipt_lines_paise", sql`${t.paise} >= 0`),
  ],
);

export const leftovers = pgTable(
  "leftovers",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    visitorId: visitorId(),
    placeId: integer("place_id")
      .notNull()
      .references(() => places.id),
    crop: text().notNull(),
    kg: integer().notNull(),
    pricePaise: integer("price_paise").notNull(),
    sellInHours: smallint("sell_in_hours").notNull(),
  },
  (t) => [
    index("leftovers_visitor_id_idx").on(t.visitorId),
    index("leftovers_place_id_idx").on(t.placeId),
    check("leftovers_amounts", sql`${t.kg} between 1 and 1000 and ${t.pricePaise} > 0 and ${t.sellInHours} between 1 and 72`),
  ],
);

/** A buyer asking to meet the farmer about leftover crop. */
export const leftoverAsks = pgTable(
  "leftover_asks",
  {
    leftoverId: integer("leftover_id")
      .notNull()
      .references(() => leftovers.id, { onDelete: "cascade" }),
    visitorId: uuid("visitor_id")
      .notNull()
      .references(() => visitors.id, { onDelete: "cascade" }),
  },
  (t) => [unique("leftover_asks_once").on(t.visitorId, t.leftoverId), index("leftover_asks_leftover_id_idx").on(t.leftoverId)],
);
