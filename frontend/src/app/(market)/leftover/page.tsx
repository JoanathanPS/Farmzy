import type { Metadata } from "next";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/market/ActionForm";
import { LeftoverList } from "@/components/market/LeftoverList";
import { getDb } from "@/db";
import { CROPS, CROP_KEYS } from "@/lib/crops";
import { loadLeftovers } from "@/lib/market";
import { getVisitor } from "@/lib/visitor";
import { addLeftover } from "../actions";
import Loading from "../loading";

export const metadata: Metadata = { title: "Leftover crop | Farmzy" };

async function Leftovers() {
  return <LeftoverList rows={await loadLeftovers(getDb(), await getVisitor())} />;
}

export default function LeftoverPage() {
  return (
    <div className="split">
      <section className="ask-panel" aria-labelledby="extra-title">
        <h1 id="extra-title" className="title">
          I have extra.
        </h1>
        <p className="mt-3 text-lg">Say what’s left and when it must go. The most urgent crop is always listed first.</p>
        <ActionForm action={addLeftover} className="fields">
          <label>
            Crop
            <select name="crop" defaultValue="tomato">
              {CROP_KEYS.map((key) => (
                <option key={key} value={key}>
                  {CROPS[key].en}
                </option>
              ))}
            </select>
          </label>
          <label>
            Weight in kg
            <input name="kg" type="number" inputMode="numeric" min={1} max={1000} defaultValue={15} required />
          </label>
          <label>
            Rupees per kg
            <input name="rupees" type="number" inputMode="numeric" min={1} max={200} defaultValue={12} required />
          </label>
          <label>
            Hours left to sell
            <input name="hours" type="number" inputMode="numeric" min={1} max={72} defaultValue={8} required />
          </label>
          <SubmitButton className="btn btn-solid btn-big wide">List my extra crop</SubmitButton>
        </ActionForm>
      </section>
      <section aria-labelledby="left-title">
        <h2 id="left-title" className="title-s">
          Must sell soon
        </h2>
        <Suspense fallback={<Loading />}>
          <Leftovers />
        </Suspense>
      </section>
    </div>
  );
}
