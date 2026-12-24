import type { Where } from "./market";

export type Lang = "en" | "ta";

// The Tamil still needs checking by a fluent speaker before farmers use it.
export const FARMER_TEXT = {
  en: {
    title: "Orders near you",
    playing: "You’re playing Meena’s farm.",
    place: "See your Place",
    price: "₹{price} per kg to you",
    where: "{km} km away, by {day}",
    amount: "How much can you supply?",
    yes: "I can supply {kg} kg",
    no: "Not now",
    ask: "Where do you want to meet?",
    meet: { farm: "At my farm", market: "At the market", phone: "By phone" } satisfies Record<Where, string>,
    supplying: "You said yes to {kg} kg",
    first: "Nothing is sold until both of you say yes.",
    agree: "We met, and I agree to sell",
    waiting: "You agreed. Now the buyer decides.",
    buyer: "Answer as the buyer",
    helper: "A helper takes ₹{share} per kg. It’s on the bill.",
    undo: "Take it back",
    done: "Sold. You get ₹{total}.",
    bill: "See the bill",
    declined: "You said not now.",
    again: "Show it again",
    full: "Other farms filled this order.",
    asked: "Buyers need",
    supplied: "Farms supply",
    left: "still needed",
  },
  ta: {
    title: "உங்கள் அருகில் உள்ள ஆர்டர்கள்",
    playing: "நீங்கள் இப்போது மீனாவின் பண்ணை.",
    place: "உங்கள் பக்கத்தைப் பார்க்க",
    price: "உங்களுக்கு கிலோவுக்கு ₹{price}",
    where: "{km} கி.மீ. தொலைவில், {day}க்குள்",
    amount: "எவ்வளவு தர முடியும்?",
    yes: "{kg} கிலோ தர முடியும்",
    no: "இப்போது வேண்டாம்",
    ask: "எங்கே சந்திக்கலாம்?",
    meet: { farm: "என் வயலில்", market: "சந்தையில்", phone: "தொலைபேசியில்" } satisfies Record<Where, string>,
    supplying: "{kg} கிலோ தருவதாகச் சொன்னீர்கள்",
    first: "இருவரும் சம்மதித்தால் மட்டுமே விற்பனை.",
    agree: "சந்தித்தோம், விற்க சம்மதம்",
    waiting: "நீங்கள் சம்மதித்தீர்கள். இனி வாங்குபவர் முடிவு செய்வார்.",
    buyer: "வாங்குபவராகப் பதிலளிக்க",
    helper: "உதவியாளருக்கு கிலோவுக்கு ₹{share}. அது பில்லில் உள்ளது.",
    undo: "திரும்பப் பெறு",
    done: "விற்பனை முடிந்தது. உங்களுக்கு ₹{total}.",
    bill: "பில்லைப் பார்க்க",
    declined: "இப்போது வேண்டாம் என்றீர்கள்.",
    again: "மீண்டும் காட்டு",
    full: "மற்ற பண்ணைகள் இந்த ஆர்டரை நிரப்பிவிட்டன.",
    asked: "வாங்குபவர்களுக்குத் தேவை",
    supplied: "பண்ணைகள் தருவது",
    left: "இன்னும் தேவை",
  },
} as const;

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
