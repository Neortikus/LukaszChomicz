import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pl", "en"],
  defaultLocale: "pl",
  // Polish lives at the root (/mentoring), English under /en (/en/mentoring).
  localePrefix: "as-needed",
  // Don't bounce Polish visitors with English browsers to /en.
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/mentoring": "/mentoring",
    "/interim-manager": { pl: "/interim-manager", en: "/interim-management" },
    "/szkolenia": { pl: "/szkolenia", en: "/training" },
    "/wystapienia": { pl: "/wystapienia", en: "/speaking" },
    "/networking-w-gorach": { pl: "/networking-w-gorach", en: "/mountain-networking" },
    "/wydarzenia": { pl: "/wydarzenia", en: "/events" },
    "/ksiazki": { pl: "/ksiazki", en: "/books" },
    "/kursy": { pl: "/kursy", en: "/courses" },
    "/media": "/media",
    "/linkaris": "/linkaris",
    "/o-mnie": { pl: "/o-mnie", en: "/about" },
    "/kontakt": { pl: "/kontakt", en: "/contact" },
    "/wydarzenia/bieszczady-na-zywo": { pl: "/wydarzenia/bieszczady-na-zywo", en: "/events/bieszczady-live" },
    "/regulamin": { pl: "/regulamin", en: "/terms" },
    "/polityka-prywatnosci": { pl: "/polityka-prywatnosci", en: "/privacy-policy" },
    "/regulamin-newslettera": { pl: "/regulamin-newslettera", en: "/newsletter-terms" },
    // Kampania grudniowa (tylko po polsku; wersja /en pokazuje tę samą treść i nie jest indeksowana).
    "/wyzwanie": "/wyzwanie",
    "/wyzwanie/dziekuje": "/wyzwanie/dziekuje",
    "/test-lidera": "/test-lidera",
    "/kalkulator-delegowania": "/kalkulator-delegowania",
    "/warsztat": "/warsztat",
    "/warsztat/dziekuje": "/warsztat/dziekuje",
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
