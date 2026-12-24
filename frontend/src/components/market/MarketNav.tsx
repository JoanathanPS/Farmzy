"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGES = [
  { href: "/demand", label: "Buyer" },
  { href: "/farmer", label: "Farmer" },
  { href: "/helper", label: "Helper" },
  { href: "/leftover", label: "Leftovers" },
];

export function MarketNav() {
  const path = usePathname();
  return (
    <nav aria-label="Market" className="market-nav">
      {PAGES.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
