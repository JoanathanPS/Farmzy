import type { Metadata, Viewport } from "next";
import { Anek_Tamil } from "next/font/google";
import "./globals.css";

// One family draws both Latin and Tamil, so neither language is a fallback.
const anek = Anek_Tamil({
  subsets: ["latin", "latin-ext", "tamil"],
  axes: ["wdth"],
  variable: "--font-anek",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://farmzy.joanathan.in"),
  title: "Farmzy: the buyers come to the farm",
  description:
    "Small orders join into one bulk order for the farmer, and everyone sees where the money goes. A project by Joanathan.",
};

export const viewport: Viewport = { themeColor: "#CFE9F5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={anek.variable}>
      <body>{children}</body>
    </html>
  );
}
