"use client";

import { useId, useState, type CSSProperties } from "react";

/** How much of the order this farm takes. Starts at everything that is left. */
export function KgSlider({ max, label, button }: { max: number; label: string; button: string }) {
  const [kg, setKg] = useState(max);
  const id = useId();
  return (
    <>
      {max > 1 && (
        <div>
          <label htmlFor={id} className="font-semibold">
            {label}
          </label>
          <input
            id={id}
            className="range"
            type="range"
            min={1}
            max={max}
            value={kg}
            aria-valuetext={`${kg} kg`}
            style={{ "--min": 1, "--max": max, "--value": kg } as CSSProperties}
            onChange={(e) => setKg(Number(e.target.value))}
          />
        </div>
      )}
      <input type="hidden" name="kg" value={kg} />
      <button type="submit" className="btn btn-yes btn-big">
        {button.replace("{kg}", String(kg))}
      </button>
    </>
  );
}
