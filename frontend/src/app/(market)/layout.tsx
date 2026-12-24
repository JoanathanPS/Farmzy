import Link from "next/link";
import { Suspense } from "react";
import { MarketNav } from "@/components/market/MarketNav";
import { getVisitor } from "@/lib/visitor";
import { startOver } from "./actions";
import "./market.css";

async function StartOver() {
  if (!(await getVisitor())) return null;
  return (
    <form action={startOver}>
      <button type="submit" className="link min-h-11 cursor-pointer">
        Start over
      </button>
    </form>
  );
}

export default function MarketLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="market">
      <header className="market-head">
        <Link href="/" className="wordmark">
          Farmzy
        </Link>
        <Suspense>
          <MarketNav />
        </Suspense>
      </header>
      <main className="market-main">{children}</main>
      <footer className="market-foot">
        <p>This is an example market. Only you can see what you add, and it’s deleted after a day.</p>
        <Suspense>
          <StartOver />
        </Suspense>
      </footer>
    </div>
  );
}
