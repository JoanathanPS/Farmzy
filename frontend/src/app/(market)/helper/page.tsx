import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/market/ActionForm";
import { OpenBill } from "@/components/market/OpenBill";
import { getDb } from "@/db";
import { cropName } from "@/lib/crops";
import { MAX_HELPER_PAISE, loadOrders } from "@/lib/market";
import { getVisitor } from "@/lib/visitor";
import { MEET, dayName } from "@/lib/words";
import { setHelperShare } from "../actions";
import Loading from "../loading";

export const metadata: Metadata = { title: "Helpers | Farmzy" };

async function Jobs() {
  const orders = await loadOrders(getDb(), await getVisitor());
  const jobs = orders.flatMap((order) =>
    order.offers.filter((o) => o.mine && o.meet && o.status !== "agreed").map((offer) => ({ order, offer })),
  );
  if (jobs.length === 0) {
    return (
      <div className="mt-10 grid max-w-[34em] justify-items-start gap-4">
        <h2 className="title-s">No farmer needs help right now.</h2>
        <p className="text-lg">Say yes to an order as the farmer and choose where to meet. Then it shows up here.</p>
        <Link className="btn btn-solid" href="/farmer">
          Go to the farmer’s screen
        </Link>
      </div>
    );
  }
  return (
    <ul className="offers">
      {jobs.map(({ order, offer }) => (
        <li key={offer.id} className="split">
          <div>
            <h2 className="title-s">
              {offer.kg} kg of {cropName(order.crop).toLowerCase()}
            </h2>
            <p className="mt-2 text-lg">
              From {offer.place.name} to {order.town}, {order.km} km, by {dayName(order.needInDays)}.
              <br />
              Meeting: {MEET[offer.meet!.where].toLowerCase()}
            </p>
            <ActionForm action={setHelperShare} hidden={{ offer: offer.id }} className="fields">
              <label className="wide">
                Your share for each kg, in rupees
                <input
                  name="rupees"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={MAX_HELPER_PAISE / 100}
                  defaultValue={offer.split.helper / 100 || 2}
                  required
                />
              </label>
              <SubmitButton className="btn btn-solid btn-big wide">Put my share on the bill</SubmitButton>
            </ActionForm>
            <p className="mt-3">Changing your share asks both sides to agree again.</p>
          </div>
          <OpenBill offer={offer} />
        </li>
      ))}
    </ul>
  );
}

export default function HelperPage() {
  return (
    <>
      <h1 className="title max-w-[13em]">Help with a sale, and show your share.</h1>
      <p className="mt-3 max-w-[36em] text-lg">
        Helpers bring the two sides together, sort the crop or handle the load. The farmer and the buyer see what they take before they agree.
      </p>
      <Suspense fallback={<Loading />}>
        <Jobs />
      </Suspense>
    </>
  );
}
