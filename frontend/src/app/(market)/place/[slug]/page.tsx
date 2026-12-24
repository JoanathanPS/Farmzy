import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { Suspense } from "react";
import { CopyLink } from "@/components/market/CopyLink";
import { LeftoverList } from "@/components/market/LeftoverList";
import { getDb } from "@/db";
import { cropName } from "@/lib/crops";
import { loadLeftovers, loadOrders, loadPlace } from "@/lib/market";
import { getVisitor } from "@/lib/visitor";
import Loading from "../../loading";

export const metadata: Metadata = { title: "A farmer’s Place | Farmzy" };

async function Place({ params }: PageProps<"/place/[slug]">) {
  const [{ slug }, visitor, head] = await Promise.all([params, getVisitor(), headers()]);
  const db = getDb();
  const place = await loadPlace(db, slug);
  if (!place) notFound();

  const [rows, orders] = await Promise.all([loadLeftovers(db, visitor, place.id), loadOrders(db, visitor)]);
  const supplying = orders.flatMap((order) =>
    order.offers.filter((o) => o.place.id === place.id).map((offer) => ({ order, offer })),
  );
  const host = head.get("host") ?? "localhost:3000";
  const url = `${host.startsWith("localhost") ? "http" : "https"}://${host}/place/${place.slug}`;
  const qr = await QRCode.toString(url, { type: "svg", margin: 0, color: { dark: "#17246B", light: "#0000" } });

  return (
    <article className="place">
      <header className="place-sign">
        <h1>{place.name}</h1>
        <p>{place.town}</p>
      </header>
      <div className="split mt-10">
        <div className="grid content-start gap-10">
          <p className="max-w-[28em] text-2xl leading-snug">{place.about}</p>
          <section>
            <h2 className="title-s">Growing now</h2>
            <p className="mt-2 text-xl">{place.crops.map((c) => cropName(c)).join(", ")}</p>
          </section>
          <section>
            <h2 className="title-s">Where to meet</h2>
            <p className="mt-2 text-xl">{place.meetAt}</p>
          </section>
          {rows.length > 0 && (
            <section>
              <h2 className="title-s">Extra crop today</h2>
              <LeftoverList rows={rows} showPlace={false} />
            </section>
          )}
          {supplying.length > 0 && (
            <section>
              <h2 className="title-s">Orders this farm is filling</h2>
              <ul className="rows">
                {supplying.map(({ order, offer }) => (
                  <li key={offer.id}>
                    <Link className="link" href={`/demand/${order.id}`}>
                      {cropName(order.crop)} for {order.town}
                    </Link>
                    <span>{offer.kg} kg</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside className="place-share" aria-labelledby="share-title">
          <h2 id="share-title" className="title-s">
            Share this Place
          </h2>
          <div className="qr" role="img" aria-label="QR code that opens this page" dangerouslySetInnerHTML={{ __html: qr }} />
          <p className="break-all">{url}</p>
          <CopyLink url={url} />
        </aside>
      </div>
    </article>
  );
}

export default function PlacePage(props: PageProps<"/place/[slug]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Place {...props} />
    </Suspense>
  );
}
