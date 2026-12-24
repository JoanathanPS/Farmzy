import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/market/ActionForm";
import { KgSlider } from "@/components/market/KgSlider";
import { OrderBar } from "@/components/market/OrderBar";
import { getDb } from "@/db";
import { cropName } from "@/lib/crops";
import { FARMER_TEXT, fill, type Lang } from "@/lib/farmer-text";
import { loadOrders, type Order } from "@/lib/market";
import { getVisitor } from "@/lib/visitor";
import { dayName } from "@/lib/words";
import { agree, chooseMeet, declineOrder, offerKg, undoOffer } from "../actions";
import Loading from "../loading";

export const metadata: Metadata = { title: "The farmer’s screen | Farmzy" };

const amount = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function OrderCard({ order, lang }: { order: Order; lang: Lang }) {
  const t = FARMER_TEXT[lang];
  const mine = order.offers.find((o) => o.mine);
  const full = order.leftKg === 0 && !mine;

  if (order.declined || full) {
    return (
      <li className="farm-card quiet">
        <h2>
          {cropName(order.crop, lang)}, {order.askedKg} kg
        </h2>
        <p>{full ? t.full : t.declined}</p>
        {!full && (
          <ActionForm action={undoOffer} hidden={{ demand: order.id }}>
            <SubmitButton className="link min-h-11">{t.again}</SubmitButton>
          </ActionForm>
        )}
      </li>
    );
  }

  return (
    <li className={mine ? "farm-card said-yes" : "farm-card"}>
      <h2>{cropName(order.crop, lang)}</h2>
      <p className="farm-kg">{mine ? mine.kg : order.leftKg} kg</p>
      <p className="text-xl font-bold">{fill(t.price, { price: order.pricePaise / 100 })}</p>
      <p>{fill(t.where, { km: order.km, day: dayName(order.needInDays, lang) })}</p>

      {!mine && (
        <>
          <OrderBar order={order} labels={t} />
          <ActionForm action={offerKg} hidden={{ demand: order.id }} className="grid gap-3">
            <KgSlider key={order.leftKg} max={order.leftKg} label={t.amount} button={t.yes} />
          </ActionForm>
          <ActionForm action={declineOrder} hidden={{ demand: order.id }}>
            <SubmitButton className="btn btn-plain btn-big">{t.no}</SubmitButton>
          </ActionForm>
        </>
      )}

      {mine && mine.status === "agreed" && (
        <div className="farm-step">
          <p className="text-2xl font-extrabold">{fill(t.done, { total: amount.format((mine.split.farmer * mine.kg) / 100) })}</p>
          <Link className="link" href={`/demand/${order.id}`}>
            {t.bill}
          </Link>
        </div>
      )}

      {mine && mine.status !== "agreed" && (
        <div className="farm-step">
          {!mine.meet ? (
            <ActionForm action={chooseMeet} hidden={{ offer: mine.id }} className="grid gap-3">
              <p className="text-2xl font-extrabold">{t.ask}</p>
              {(["farm", "market", "phone"] as const).map((where) => (
                <SubmitButton key={where} name="where" value={where} className="btn btn-plain btn-big">
                  {t.meet[where]}
                </SubmitButton>
              ))}
            </ActionForm>
          ) : (
            <>
              <p className="text-2xl font-extrabold">{t.meet[mine.meet.where]}</p>
              {mine.split.helper > 0 && <p>{fill(t.helper, { share: mine.split.helper / 100 })}</p>}
              {mine.meet.farmerOk ? (
                <p>
                  {t.waiting}{" "}
                  <Link className="link" href={`/demand/${order.id}`}>
                    {t.buyer}
                  </Link>
                </p>
              ) : (
                <>
                  <p>{t.first}</p>
                  <ActionForm action={agree} hidden={{ offer: mine.id, side: "farmer" }}>
                    <SubmitButton className="btn btn-yes btn-big">{t.agree}</SubmitButton>
                  </ActionForm>
                </>
              )}
            </>
          )}
          <ActionForm action={undoOffer} hidden={{ demand: order.id }}>
            <SubmitButton className="link min-h-11">{t.undo}</SubmitButton>
          </ActionForm>
        </div>
      )}
    </li>
  );
}

async function Inbox({ searchParams }: PageProps<"/farmer">) {
  const lang: Lang = (await searchParams).lang === "ta" ? "ta" : "en";
  const t = FARMER_TEXT[lang];
  const orders = await loadOrders(getDb(), await getVisitor());
  // Orders this farm can still act on come first, nearest first.
  const rank = (o: Order) => (o.offers.some((x) => x.mine) ? 0 : o.declined || o.leftKg === 0 ? 2 : 1);
  orders.sort((a, b) => rank(a) - rank(b) || a.km - b.km || a.needInDays - b.needInDays);

  return (
    <div lang={lang}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 className="title">{t.title}</h1>
          <p className="mt-3 text-lg">
            {t.playing}{" "}
            <Link className="link" href="/place/meenas-farm">
              {t.place}
            </Link>
          </p>
        </div>
        <div className="lang" role="group" aria-label="Language">
          <Link href="/farmer" lang="en" aria-current={lang === "en" ? "true" : undefined}>
            English
          </Link>
          <Link href="/farmer?lang=ta" lang="ta" aria-current={lang === "ta" ? "true" : undefined}>
            தமிழ்
          </Link>
        </div>
      </div>
      <ul className="farm-cards">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} lang={lang} />
        ))}
      </ul>
    </div>
  );
}

export default function FarmerPage(props: PageProps<"/farmer">) {
  return (
    <Suspense fallback={<Loading />}>
      <Inbox {...props} />
    </Suspense>
  );
}
