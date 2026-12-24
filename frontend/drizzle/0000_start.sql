CREATE TYPE "public"."meet_where" AS ENUM('farm', 'market', 'phone');--> statement-breakpoint
CREATE TYPE "public"."offer_status" AS ENUM('offered', 'agreed', 'declined');--> statement-breakpoint
CREATE TYPE "public"."receipt_role" AS ENUM('farmer', 'transport', 'helper', 'farmzy');--> statement-breakpoint
CREATE TABLE "demand_parts" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "demand_parts_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"visitor_id" uuid,
	"demand_id" integer NOT NULL,
	"buyer" text NOT NULL,
	"kg" integer NOT NULL,
	CONSTRAINT "demand_parts_kg" CHECK ("demand_parts"."kg" between 1 and 1000)
);
--> statement-breakpoint
CREATE TABLE "demands" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "demands_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"visitor_id" uuid,
	"crop" text NOT NULL,
	"town" text NOT NULL,
	"km" smallint NOT NULL,
	"need_in_days" smallint NOT NULL,
	"price_paise" integer NOT NULL,
	"transport_paise" integer NOT NULL,
	CONSTRAINT "demands_price" CHECK ("demands"."price_paise" > 0 and "demands"."transport_paise" >= 0),
	CONSTRAINT "demands_need_in_days" CHECK ("demands"."need_in_days" between 1 and 14)
);
--> statement-breakpoint
CREATE TABLE "leftover_asks" (
	"leftover_id" integer NOT NULL,
	"visitor_id" uuid NOT NULL,
	CONSTRAINT "leftover_asks_once" UNIQUE("visitor_id","leftover_id")
);
--> statement-breakpoint
CREATE TABLE "leftovers" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "leftovers_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"visitor_id" uuid,
	"place_id" integer NOT NULL,
	"crop" text NOT NULL,
	"kg" integer NOT NULL,
	"price_paise" integer NOT NULL,
	"sell_in_hours" smallint NOT NULL,
	CONSTRAINT "leftovers_amounts" CHECK ("leftovers"."kg" between 1 and 1000 and "leftovers"."price_paise" > 0 and "leftovers"."sell_in_hours" between 1 and 72)
);
--> statement-breakpoint
CREATE TABLE "meets" (
	"offer_id" integer PRIMARY KEY NOT NULL,
	"visitor_id" uuid,
	"where" "meet_where" NOT NULL,
	"farmer_ok" boolean DEFAULT false NOT NULL,
	"buyer_ok" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "offers" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "offers_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"visitor_id" uuid,
	"demand_id" integer NOT NULL,
	"place_id" integer NOT NULL,
	"kg" integer NOT NULL,
	"status" "offer_status" DEFAULT 'offered' NOT NULL,
	CONSTRAINT "offers_one_per_farm" UNIQUE("visitor_id","demand_id","place_id"),
	CONSTRAINT "offers_kg" CHECK (("offers"."status" = 'declined' and "offers"."kg" = 0) or ("offers"."status" <> 'declined' and "offers"."kg" > 0))
);
--> statement-breakpoint
CREATE TABLE "places" (
	"id" integer PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"town" text NOT NULL,
	"about" text NOT NULL,
	"crops" text[] NOT NULL,
	"meet_at" text NOT NULL,
	CONSTRAINT "places_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "receipt_lines" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "receipt_lines_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"visitor_id" uuid,
	"offer_id" integer NOT NULL,
	"role" "receipt_role" NOT NULL,
	"paise" integer NOT NULL,
	CONSTRAINT "receipt_lines_one_per_role" UNIQUE("offer_id","role"),
	CONSTRAINT "receipt_lines_paise" CHECK ("receipt_lines"."paise" >= 0)
);
--> statement-breakpoint
CREATE TABLE "visitors" (
	"id" uuid PRIMARY KEY NOT NULL,
	"expires_at" timestamp with time zone DEFAULT now() + interval '1 day' NOT NULL
);
--> statement-breakpoint
ALTER TABLE "demand_parts" ADD CONSTRAINT "demand_parts_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "demand_parts" ADD CONSTRAINT "demand_parts_demand_id_demands_id_fk" FOREIGN KEY ("demand_id") REFERENCES "public"."demands"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "demands" ADD CONSTRAINT "demands_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leftover_asks" ADD CONSTRAINT "leftover_asks_leftover_id_leftovers_id_fk" FOREIGN KEY ("leftover_id") REFERENCES "public"."leftovers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leftover_asks" ADD CONSTRAINT "leftover_asks_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leftovers" ADD CONSTRAINT "leftovers_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leftovers" ADD CONSTRAINT "leftovers_place_id_places_id_fk" FOREIGN KEY ("place_id") REFERENCES "public"."places"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meets" ADD CONSTRAINT "meets_offer_id_offers_id_fk" FOREIGN KEY ("offer_id") REFERENCES "public"."offers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meets" ADD CONSTRAINT "meets_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "offers" ADD CONSTRAINT "offers_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "offers" ADD CONSTRAINT "offers_demand_id_demands_id_fk" FOREIGN KEY ("demand_id") REFERENCES "public"."demands"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "offers" ADD CONSTRAINT "offers_place_id_places_id_fk" FOREIGN KEY ("place_id") REFERENCES "public"."places"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "receipt_lines" ADD CONSTRAINT "receipt_lines_visitor_id_visitors_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."visitors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "receipt_lines" ADD CONSTRAINT "receipt_lines_offer_id_offers_id_fk" FOREIGN KEY ("offer_id") REFERENCES "public"."offers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "demand_parts_demand_id_idx" ON "demand_parts" USING btree ("demand_id");--> statement-breakpoint
CREATE INDEX "demand_parts_visitor_id_idx" ON "demand_parts" USING btree ("visitor_id");--> statement-breakpoint
CREATE INDEX "demands_visitor_id_idx" ON "demands" USING btree ("visitor_id");--> statement-breakpoint
CREATE INDEX "leftover_asks_leftover_id_idx" ON "leftover_asks" USING btree ("leftover_id");--> statement-breakpoint
CREATE INDEX "leftovers_visitor_id_idx" ON "leftovers" USING btree ("visitor_id");--> statement-breakpoint
CREATE INDEX "leftovers_place_id_idx" ON "leftovers" USING btree ("place_id");--> statement-breakpoint
CREATE INDEX "meets_visitor_id_idx" ON "meets" USING btree ("visitor_id");--> statement-breakpoint
CREATE INDEX "offers_demand_id_idx" ON "offers" USING btree ("demand_id");--> statement-breakpoint
CREATE INDEX "offers_place_id_idx" ON "offers" USING btree ("place_id");--> statement-breakpoint
CREATE INDEX "receipt_lines_visitor_id_idx" ON "receipt_lines" USING btree ("visitor_id");--> statement-breakpoint
CREATE INDEX "visitors_expires_at_idx" ON "visitors" USING btree ("expires_at");