import Link from "next/link";
import { askForLeftover } from "@/app/(market)/actions";
import { cropName } from "@/lib/crops";
import type { Leftover } from "@/lib/market";
import { formatRupees } from "@/lib/receipt";
import { ActionForm, SubmitButton } from "./ActionForm";

export function LeftoverList({ rows, showPlace = true }: { rows: Leftover[]; showPlace?: boolean }) {
  return (
    <ul className="leftovers">
      {rows.map((row) => (
        <li key={row.id}>
          <h3>
            {row.kg} kg of {cropName(row.crop).toLowerCase()}
          </h3>
          <p className="leftover-price">{formatRupees(row.pricePaise)} per kg</p>
          <p className="leftover-time">Sell within {row.sellInHours === 1 ? "1 hour" : `${row.sellInHours} hours`}</p>
          {showPlace && (
            <p>
              <Link className="link" href={`/place/${row.place.slug}`}>
                {row.place.name}
              </Link>
              , {row.place.town}
            </p>
          )}
          {row.asked ? (
            <p className="state agreed">You asked to meet. {row.place.meetAt}.</p>
          ) : (
            <ActionForm action={askForLeftover} hidden={{ leftover: row.id }}>
              <SubmitButton className="btn btn-plain">Ask to meet</SubmitButton>
            </ActionForm>
          )}
        </li>
      ))}
    </ul>
  );
}
