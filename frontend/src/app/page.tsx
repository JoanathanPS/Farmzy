import { BillMaker } from "@/components/BillMaker";
import { FarmerCard } from "@/components/FarmerCard";
import { Hero } from "@/components/hero/Hero";

const OLD_VERSION = "https://github.com/JoanathanPS/Farmzy/tree/hackathonversion";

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
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-6 px-(--gutter) py-4">
        <a href="#top" className="text-2xl font-extrabold tracking-tight [font-stretch:115%]">
          Farmzy
        </a>
        <nav aria-label="Main" className="flex gap-6 font-semibold max-sm:hidden">
          <a className="py-2 hover:underline" href="#how">How it works</a>
          <a className="py-2 hover:underline" href="#bill">The bill</a>
          <a className="py-2 hover:underline" href="#note">Author’s note</a>
        </nav>
      </header>

      <main id="top">
        <Hero />

        <section id="how" className="grid gap-12 px-(--gutter) py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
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

        <section id="bill" className="bg-crate px-(--gutter) py-20 lg:py-28">
          <h2 className="title max-w-[14em]">Move the prices and see who gets what.</h2>
          <p className="mt-4 mb-12 max-w-[36em] text-xl">
            Middlemen do real work, so they can stay. They just can’t hide their share.
          </p>
          <BillMaker />
        </section>

        <section className="on-dark bg-leaf px-(--gutter) py-20 text-white lg:py-28">
          <div className="grid gap-14 md:grid-cols-2 lg:gap-24">
            <div>
              <h2 className="title">Extra crop? Sell it before it spoils.</h2>
              <p className="mt-5 max-w-[30em] text-xl">
                A farmer adds a photo, the weight and a sell-by time. Nearby buyers who want that crop see it first.
              </p>
            </div>
            <div>
              <h2 className="title">Every farmer gets their own Place.</h2>
              <p className="mt-5 max-w-[30em] text-xl">
                One page with their crops, their prices and where to find them. They can share it as a link or a QR code.
              </p>
            </div>
          </div>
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
              <a className="link py-2" href={OLD_VERSION}>Wanna see where we came from?</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t-[3px] border-ink px-(--gutter) py-6 text-base">
        <p>Farmzy is a project. All orders and prices are examples.</p>
        <p className="flex gap-6">
          <a className="link py-2" href="https://github.com/JoanathanPS/Farmzy">Source code</a>
          <a className="link py-2" href={OLD_VERSION}>The hackathon version</a>
        </p>
      </footer>
    </>
  );
}
