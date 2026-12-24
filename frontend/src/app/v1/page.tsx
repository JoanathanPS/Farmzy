import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import banner from "../../../public/v1-banner.jpg";

export const metadata: Metadata = { title: "Where we came from | Farmzy" };

const CARDS = [
  { label: "Soil Health", value: "72", tone: "text-green-600" },
  { label: "Irrigation", value: "OFF", tone: "text-blue-600" },
  { label: "Listings", value: "3", tone: "text-yellow-700" },
  { label: "Deliveries", value: "0", tone: "text-purple-600" },
];

export default function V1() {
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 bg-sky px-(--gutter) py-4">
        <Link href="/" className="wordmark">
          Farmzy
        </Link>
        <Link href="/" className="link py-2.5">
          Back to today’s Farmzy
        </Link>
      </header>
      <main className="px-(--gutter) py-14 lg:py-20">
        <h1 className="title">Where we came from</h1>
        <p className="mt-4 max-w-[38em] text-xl">
          The first Farmzy was a hackathon project. An ESP32 in the soil measured the field, and a dashboard told the farmer when to water. The marketplace was one small box on it.
        </p>
        <Image src={banner} alt="The banner from the hackathon version of Farmzy" className="mt-10 h-auto w-full max-w-5xl rounded-2xl" sizes="(min-width: 70rem) 64rem, 100vw" />

        <h2 className="title-s mt-16">The old dashboard</h2>
        <p className="mt-2 text-lg">Rebuilt from its own code, with sample numbers. No sensor is connected.</p>
        <div className="mt-6 max-w-5xl rounded-2xl bg-gray-50 p-6 text-gray-900 sm:p-10">
          <p className="text-center text-4xl font-bold">Farmzy Dashboard</p>
          <p className="mt-2 text-center text-xl text-gray-600">Smart Farming Intelligence Platform</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((card) => (
              <div key={card.label} className="rounded-lg bg-white p-6 shadow-lg">
                <dt className="text-sm font-medium text-gray-600">{card.label}</dt>
                <dd className={`mt-2 text-3xl font-bold ${card.tone}`}>{card.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-lg">
          <a className="link py-2" href="https://canva.link/tm3pw0pfgxw8cic">See the slides</a>
          <a className="link py-2" href="https://github.com/JoanathanPS/Farmzy/tree/hackathonversion">Read the old code</a>
        </p>
      </main>
    </>
  );
}
