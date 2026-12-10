import "@fontsource-variable/montserrat/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "../globals.css";
import "./offer.css";

import type { Metadata, Viewport } from "next";

// Osobny układ dla prywatnych ofert: bez menu strony, bez linków do innych podstron.
export const metadata: Metadata = {
  title: "Oferta | Łukasz Chomicz",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};

export const viewport: Viewport = { themeColor: "#211d29" };

export default function OfferLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="of-body">{children}</body>
    </html>
  );
}
