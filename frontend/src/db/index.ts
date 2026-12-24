import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type Db = NodePgDatabase<typeof schema>;
export type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

const store = globalThis as typeof globalThis & { farmzyDb?: Db };

/** Connects on first use, so building the site needs no database. */
export function getDb(): Db {
  if (!store.farmzyDb) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local.");
    const pool = new Pool({ connectionString, max: 5, idleTimeoutMillis: 10_000, connectionTimeoutMillis: 10_000 });
    pool.on("error", (error) => console.error("Database connection dropped:", error.message));
    store.farmzyDb = drizzle(pool, { schema });
  }
  return store.farmzyDb;
}
