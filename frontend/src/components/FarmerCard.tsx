"use client";

import { useRef, useState } from "react";
import { EXAMPLE_KG, EXAMPLE_SPLIT } from "@/lib/example";

const farmerPrice = EXAMPLE_SPLIT.farmer / 100;

// The Tamil still needs checking by a fluent speaker before farmers use it.
const TEXT = {
  en: {
    crop: "Tomatoes",
    price: `₹${farmerPrice} per kg to you`,
    where: "18 km away",
    when: "Needed by Saturday",
    yes: "I can supply",
    no: "Not now",
    ask: "Where do you want to meet?",
    places: ["At my farm", "At the market", "By phone"],
    asked: "We’ll ask the buyers to meet you.",
    agree: "Nothing is sold until both of you say yes.",
    declined: "No problem.",
    next: "The order goes to the next farm.",
    again: "Start again",
  },
  ta: {
    crop: "தக்காளி",
    price: `உங்களுக்கு கிலோவுக்கு ₹${farmerPrice}`,
    where: "18 கி.மீ. தொலைவில்",
    when: "சனிக்கிழமைக்குள் தேவை",
    yes: "என்னால் தர முடியும்",
    no: "இப்போது வேண்டாம்",
    ask: "எங்கே சந்திக்கலாம்?",
    places: ["என் வயலில்", "சந்தையில்", "தொலைபேசியில்"],
    asked: "உங்களைச் சந்திக்க வாங்குபவர்களிடம் கேட்போம்.",
    agree: "இருவரும் சம்மதித்தால் மட்டுமே விற்பனை.",
    declined: "பரவாயில்லை.",
    next: "ஆர்டர் அடுத்த விவசாயிக்குச் செல்லும்.",
    again: "மீண்டும் தொடங்கு",
  },
} as const;

type Step = "order" | "meet" | "asked" | "declined";

export function FarmerCard() {
  const [lang, setLang] = useState<keyof typeof TEXT>("en");
  const [step, setStep] = useState<Step>("order");
  const status = useRef<HTMLParagraphElement>(null);
  const t = TEXT[lang];

  // The pressed button disappears, so move focus to what replaced it.
  const go = (next: Step) => {
    setStep(next);
    requestAnimationFrame(() => status.current?.focus());
  };

  return (
    <div className="border-[3px] border-ink bg-white">
      <div className="flex items-center justify-between gap-4 bg-ink px-5 py-3 text-white">
        <p className="font-semibold">Try it: the farmer’s screen</p>
        <div className="flex outline-white [&_button]:outline-white" role="group" aria-label="Language">
          {(["en", "ta"] as const).map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              className={`min-h-11 cursor-pointer px-3 font-semibold ${lang === code ? "bg-white text-ink" : "underline underline-offset-4"}`}
            >
              {code === "en" ? "English" : "தமிழ்"}
            </button>
          ))}
        </div>
      </div>

      <div lang={lang} className="flex min-h-[27rem] flex-col p-5 sm:p-7">
        <p ref={status} tabIndex={-1} className="text-2xl font-bold leading-tight outline-none">
          {step === "order" && t.crop}
          {step === "meet" && t.ask}
          {step === "asked" && t.asked}
          {step === "declined" && t.declined}
        </p>

        {step === "order" && (
          <>
            <p className="text-[clamp(4rem,9vw,6.5rem)] font-extrabold leading-none tracking-tight">{EXAMPLE_KG} kg</p>
            <p className="mt-3 text-2xl font-semibold">{t.price}</p>
            <p className="mt-1 text-xl">
              {t.where}
              <br />
              {t.when}
            </p>
            <div className="mt-auto grid gap-3 pt-6 sm:grid-cols-2">
              <button type="button" className="btn btn-solid min-h-16 text-xl" onClick={() => go("meet")}>
                {t.yes}
              </button>
              <button type="button" className="btn btn-plain min-h-16 text-xl" onClick={() => go("declined")}>
                {t.no}
              </button>
            </div>
          </>
        )}

        {step === "meet" && (
          <div className="mt-6 grid gap-3">
            {t.places.map((place) => (
              <button key={place} type="button" className="btn btn-plain min-h-16 text-xl" onClick={() => go("asked")}>
                {place}
              </button>
            ))}
          </div>
        )}

        {(step === "asked" || step === "declined") && (
          <>
            <p className="mt-3 text-xl">{step === "asked" ? t.agree : t.next}</p>
            <button type="button" className="btn btn-plain mt-auto min-h-14" onClick={() => go("order")}>
              {t.again}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
