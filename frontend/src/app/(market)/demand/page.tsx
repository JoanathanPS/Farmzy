import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/market/ActionForm";
import { OrderBar } from "@/components/market/OrderBar";
import { getDb } from "@/db";
import { BUYERS, CROPS, CROP_KEYS, TOWN_KEYS, cropName } from "@/lib/crops";
import { loadOrders } from "@/lib/market";
import { getVisitor } from "@/lib/visitor";
import { dayName } from "@/lib/words";
import { addNeed } from "../actions";
import Loading from "../loading";

export const metadata: Metadata = { title: "What buyers need | Farmzy" };

async function Orders() {
  const visitor = await getVisitor();
  const orders = await loadOrders(getDb(), visitor);
  return (
    <ul className="order-list">
      {orders.map((order) => (
        <li key={order.id}>
          <h2>
            <Link href={`/demand/${order.id}`}>{cropName(order.crop)}</Link>
          </h2>
          <p>
            {order.parts.length === 1 ? "1 buyer" : `${order.parts.length} buyers`} in {order.town}, by {dayName(order.needInDays)}
          </p>
          <OrderBar order={order} />
        </li>
      ))}
    </ul>
  );
}

export default function DemandPage() {
  return (
    <div className="split">
      <section className="ask-panel" aria-labelledby="need-title">
        <h1 id="need-title" className="title">
          What do you need?
        </h1>
        <p className="mt-3 text-lg">Small orders are fine. Yours joins others nearby, so a farmer sees one big order.</p>
        <ActionForm action={addNeed} className="fields">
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
            <input name="kg" type="number" inputMode="numeric" min={1} max={1000} defaultValue={30} required />
          </label>
          <label>
            Town
            <select name="town" defaultValue="Chengalpattu">
              {TOWN_KEYS.map((town) => (
                <option key={town}>{town}</option>
              ))}
            </select>
          </label>
          <label>
            Days from now
            <input name="days" type="number" inputMode="numeric" min={1} max={14} defaultValue={3} required />
          </label>
          <label className="wide">
            Who is it for?
            <select name="buyer" defaultValue="Hostel">
              {BUYERS.map((buyer) => (
                <option key={buyer}>{buyer}</option>
              ))}
            </select>
          </label>
          <SubmitButton className="btn btn-solid btn-big wide">Post this order</SubmitButton>
        </ActionForm>
      </section>

      <section aria-labelledby="orders-title">
        <h2 id="orders-title" className="title-s">
          Orders farmers can see now
        </h2>
        <Suspense fallback={<Loading />}>
          <Orders />
        </Suspense>
      </section>
    </div>
  );
}
