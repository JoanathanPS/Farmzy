import type { Metadata } from "next";
import Link from "next/link";
import { BillMaker } from "@/components/BillMaker";
import { FarmerCard } from "@/components/FarmerCard";
import { Hero } from "@/components/hero/Hero";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const DOORS = [
  { href: "/demand", title: "I need crops", body: "Post an order. It joins others nearby." },
  { href: "/farmer", title: "I grow crops", body: "See bulk orders, then say yes or not now. English and Tamil." },
  { href: "/helper", title: "I help with sales", body: "Middlemen can stay. Their share goes on the bill." },
  { href: "/leftover", title: "I have extra", body: "List what’s left before it spoils." },
];

const STEPS = [
  {
    title: "Buyers say what they need",
    body: "A hostel, a hotel or a shop posts a crop, a weight and a day.",
  },
  {
    title: "Nearby orders join up",
    body: "Farmzy adds small orders for the same crop into one that’s worth a farmer’s trip.",
  },
  {
    title: "The farmer decides",
    body: "One farm can take the whole order, or a few farms can share it. Saying no costs nothing.",
  },
  {
    title: "They meet, then agree",
    body: "At the farm, at a market or by phone. Buyers check the crop, and both sides say yes.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-head">
        <a href="#top" className="wordmark">
          Farmzy
        </a>
        <nav aria-label="Main" className="flex items-center gap-7 font-semibold">
          <a className="link-quiet max-sm:hidden" href="#bill">The bill</a>
          <a className="link-quiet max-sm:hidden" href="#note">Author’s note</a>
          <a className="btn btn-solid" href="#market">Open the market</a>
        </nav>
      </header>

      <main id="top">
        <Hero />

        <section id="market" className="relative bg-white px-(--gutter) py-20 lg:py-28">
          <h2 className="title">Open the market.</h2>
          <p className="mt-5 max-w-[36em] text-xl">
            Try it from every side. No sign-up, and only you can see what you add.
          </p>
          <ul className="doors">
            {DOORS.map((door) => (
              <li key={door.href}>
                <Link href={door.href}>
                  <strong>{door.title}</strong>
                  <span>{door.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="how" className="grid gap-12 bg-sky px-(--gutter) py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <div>
            <h2 className="title max-w-[11em]">Farmers shouldn’t have to go looking for customers.</h2>
            <ol className="mt-10 grid gap-7">
              {STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[3.25rem_1fr] items-start">
                  <span aria-hidden="true" className="text-4xl font-extrabold leading-none text-tomato">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold leading-tight">{step.title}</h3>
                    <p className="mt-1 max-w-[32em]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-center">
            <FarmerCard />
          </div>
        </section>

        <section id="bill" className="px-(--gutter) py-20 lg:py-28">
          <h2 className="title max-w-[14em]">Move the prices and see who gets what.</h2>
          <p className="mt-4 mb-12 max-w-[36em] text-xl">
            Middlemen do real work, so they can stay. They just can’t hide their share.
          </p>
          <BillMaker />
        </section>

        <section className="bg-ink px-(--gutter) py-20 text-white lg:py-28">
          <h2 className="title max-w-[11em]">Every farmer gets their own Place.</h2>
          <p className="mt-5 max-w-[34em] text-xl">
            One page with their crops, what’s left over and where to meet. They can share it as a link or a QR code.
          </p>
          <p className="mt-8">
            <Link className="btn border-white bg-white text-ink hover:bg-sky" href="/place/meenas-farm">
              Visit Meena’s farm
            </Link>
          </p>
        </section>

        <section id="note" className="grid gap-8 px-(--gutter) py-20 lg:grid-cols-[2fr_3fr] lg:py-28" aria-labelledby="note-title">
          <h2 id="note-title" className="title">The author’s note</h2>
          <div className="grid max-w-[38em] gap-5 text-xl">
            <p>
              Farmzy started at a hackathon as an ESP32 in the soil, telling a farmer what the field needed. Then I saw a
              reel about a farmers’ own place. They sold at 5 instead of 3, and people paid 5 instead of 12. It made me
              think the harder part comes after the harvest: a farmer can’t grow food all day and go looking for
              customers too.
            </p>
            <p>
              So here, the buyers go first. Bulk orders come to the farmer, and the farmer decides whether to meet, what
              to sell and at what price. Middlemen can stay, as long as everyone can see what they take. Farmzy is only
              the software, and for now it’s a project. The orders you see are examples.
            </p>
            <p className="text-2xl font-extrabold">Joanathan</p>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-3 text-lg">
              <a className="btn btn-solid" href="https://joanathan.in/">Read my résumé</a>
              <Link className="link py-2" href="/v1">Wanna see where we came from?</Link>
            </p>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-sky px-(--gutter) py-6">
        <p>Farmzy is a project. All farms, orders and prices are examples.</p>
        <p className="flex gap-6">
          <a className="link py-2" href="https://github.com/JoanathanPS/Farmzy">Source code</a>
          <Link className="link py-2" href="/v1">The hackathon version</Link>
        </p>
      </footer>
    </>
  );
}
