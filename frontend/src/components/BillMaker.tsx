"use client";

import { useId, useState, type CSSProperties } from "react";
import { Bill } from "./Bill";
import { EXAMPLE_KG, EXAMPLE_SHOP_PAISE, EXAMPLE_SPLIT } from "@/lib/example";
import { RBI_TOMATO_FARMER_SHARE, buildReceipt, formatRupees } from "@/lib/receipt";

type SliderProps = { label: string; min: number; max: number; paise: number; onChange: (paise: number) => void };

function Slider({ label, min, max, paise, onChange }: SliderProps) {
  const id = useId();
  const value = paise / 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="text-2xl font-extrabold tabular-nums">
          ₹{value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={`${value} rupees per kilogram`}
        style={{ "--min": min, "--max": max, "--value": value } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value) * 100)}
      />
    </div>
  );
}

export function BillMaker() {
  const [split, setSplit] = useState(EXAMPLE_SPLIT);
  const [shop, setShop] = useState(EXAMPLE_SHOP_PAISE);
  const { totalPaise, farmerShare } = buildReceipt(split);

  const saving = shop - totalPaise;
  const farmerToday = Math.round(shop * RBI_TOMATO_FARMER_SHARE);
  const farmerGain = split.farmer - farmerToday;

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20">
      <div>
        <div className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
          <Slider label="Farmer gets" min={5} max={60} paise={split.farmer} onChange={(farmer) => setSplit({ ...split, farmer })} />
          <Slider label="Transport" min={0} max={15} paise={split.transport} onChange={(transport) => setSplit({ ...split, transport })} />
          <Slider label="Helper’s share" min={0} max={15} paise={split.helper} onChange={(helper) => setSplit({ ...split, helper })} />
          <Slider label="Shop price today" min={10} max={100} paise={shop} onChange={setShop} />
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-6 border-t-[3px] border-ink pt-6 sm:grid-cols-2" aria-live="polite">
          <p>
            <strong className="block text-3xl font-extrabold leading-tight">
              {saving === 0 ? "Same price" : `${formatRupees(Math.abs(saving))} ${saving > 0 ? "less" : "more"}`}
            </strong>
            {saving >= 0 ? "for the buyer than the shop price." : "for the buyer than the shop. This deal doesn’t work."}
          </p>
          <p>
            <strong className="block text-3xl font-extrabold leading-tight">
              {farmerGain === 0 ? "Same income" : `${formatRupees(Math.abs(farmerGain))} ${farmerGain > 0 ? "more" : "less"}`}
            </strong>
            for the farmer than a 33% share of the shop price.
          </p>
        </div>

        <p className="mt-6 max-w-[38em] text-base">
          33% is the tomato farmer’s share in an{" "}
          <a className="link" href="https://rbi.org.in/scripts/PublicationsView.aspx?id=22723">
            RBI working paper
          </a>
          . The starting prices here are examples, not market rates. On this bill the farmer keeps {Math.round(farmerShare * 100)}%.
        </p>
      </div>
      <Bill split={split} kg={EXAMPLE_KG} />
    </div>
  );
}
