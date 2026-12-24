import type { Offer, Where } from "./market";

const DAY = 24 * 60 * 60 * 1000;

/** "Sunday", or "Sunday 3 January" once it's a week away. India time, wherever the server is. */
export function dayName(inDays: number, lang: "en" | "ta" = "en") {
  const date = new Date(Date.now() + inDays * DAY);
  return new Intl.DateTimeFormat(lang === "ta" ? "ta-IN" : "en-IN", {
    weekday: "long",
    ...(inDays > 6 && { day: "numeric", month: "long" }),
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export const MEET: Record<Where, string> = {
  farm: "At the farm",
  market: "At the market",
  phone: "By phone",
};

export function offerState(offer: Offer) {
  if (offer.status === "agreed") return "Both sides agreed";
  if (!offer.meet) return "The farmer is choosing where to meet";
  if (offer.meet.farmerOk) return "The farmer agreed. Waiting for the buyer";
  if (offer.meet.buyerOk) return "The buyer agreed. Waiting for the farmer";
  return "Meet first, then both sides agree";
}
