import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/market/ActionForm";
import { OpenBill } from "@/components/market/OpenBill";
import { OrderBar } from "@/components/market/OrderBar";
import { getDb } from "@/db";
import { cropName } from "@/lib/crops";
import { loadOrders } from "@/lib/market";
import { getVisitor } from "@/lib/visitor";
import { MEET, dayName, offerState } from "@/lib/words";
import { agree } from "../../actions";
import Loading from "../../loading";

export const metadata: Metadata = { title: "An order | Farmzy" };

async function OrderDetail({ params, searchParams }: PageProps<"/demand/[id]">) {
  const [{ id }, query, visitor] = await Promise.all([params, searchParams, getVisitor()]);
  const order = (await loadOrders(getDb(), visitor)).find((o) => String(o.id) === id);
  if (!order) notFound();
  const crop = cropName(order.crop);

  return (
    <>
      {"joined" in query && (
        <p className="notice" role="status">
          Your order joined {order.parts.length - 1} others. Farmers now see one order for {order.askedKg} kg.
        </p>
      )}
      {"started" in query && (
        <p className="notice" role="status">
          You started a new order. The next buyer in {order.town} who needs {crop.toLowerCase()} will join it.
        </p>
      )}

      <h1 className="big-kg">
        {order.askedKg} kg <span>of {crop.toLowerCase()}</span>
      </h1>
      <p className="mt-3 text-xl">
        For {order.town}, by {dayName(order.needInDays)}
      </p>
      <div className="mt-8">
        <OrderBar order={order} />
      </div>

      <div className="split mt-14">
        <section aria-labelledby="buyers-title">
          <h2 id="buyers-title" className="title-s">
            Who needs it
          </h2>
          <ul className="rows">
            {order.parts.map((part) => (
              <li key={part.id}>
                <span>
                  {part.buyer}
                  {part.mine && <strong> (you)</strong>}
                </span>
                <span>{part.kg} kg</span>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link className="link" href="/demand">
              Add to this order
            </Link>
          </p>
        </section>

        <section aria-labelledby="farms-title">
          <h2 id="farms-title" className="title-s">
            Who can supply it
          </h2>
          {order.offers.length === 0 && (
            <p className="mt-4 text-lg">
              No farm has said yes yet.{" "}
              <Link className="link" href="/farmer">
                Answer as the farmer
              </Link>
            </p>
          )}
          <ul className="offers">
            {order.offers.map((offer) => (
              <li key={offer.id}>
                <h3>
                  <Link className="link" href={`/place/${offer.place.slug}`}>
                    {offer.place.name}
                  </Link>{" "}
                  can supply {offer.kg} kg
                </h3>
                <p className={offer.status === "agreed" ? "state agreed" : "state"}>{offerState(offer)}</p>
                {offer.meet && <p>Meeting: {MEET[offer.meet.where].toLowerCase()}</p>}
                {offer.meet && <OpenBill offer={offer} />}
                {offer.mine && offer.meet && offer.status !== "agreed" && !offer.meet.buyerOk && (
                  <ActionForm action={agree} hidden={{ offer: offer.id, side: "buyer" }} className="mt-4">
                    <SubmitButton className="btn btn-yes">We met, and I agree to buy</SubmitButton>
                  </ActionForm>
                )}
                {offer.mine && offer.status !== "agreed" && (!offer.meet || offer.meet.buyerOk) && (
                  <Link className="link" href="/farmer">
                    Continue as the farmer
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default function OrderPage(props: PageProps<"/demand/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <OrderDetail {...props} />
    </Suspense>
  );
}
