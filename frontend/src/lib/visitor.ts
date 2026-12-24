import "server-only";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { getDb } from "@/db";
import { visitors } from "@/db/schema";
import { addVisitor } from "./market";

const COOKIE = "farmzy_visitor";
const DAY = 60 * 60 * 24;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** The random id in this browser's cookie, or null before the visitor changes anything. */
export async function getVisitor() {
  const id = (await cookies()).get(COOKIE)?.value;
  return id && UUID.test(id) ? id : null;
}

/** Only for Server Actions: makes sure this browser has a visitor row to write under. */
export async function ensureVisitor() {
  const db = getDb();
  const current = await getVisitor();
  if (current && (await db.$count(visitors, eq(visitors.id, current)))) return current;
  const id = randomUUID();
  await addVisitor(db, id);
  (await cookies()).set(COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: DAY,
    path: "/",
  });
  return id;
}

export async function forgetVisitor() {
  const id = await getVisitor();
  if (id) await getDb().delete(visitors).where(eq(visitors.id, id));
  (await cookies()).delete(COOKIE);
}
