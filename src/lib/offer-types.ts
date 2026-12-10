/**
 * Treść prywatnej oferty po spotkaniu z klientem.
 * Oferty są w repo tylko w postaci zaszyfrowanej (src/content/offers/blobs.json).
 * Źródła w czytelnej formie trzymamy poza repo, w offers-private/ (patrz scripts/offer.mjs).
 */
export type Offer = {
  /** Nazwa klienta tak, jak ma się wyświetlić, np. "Anna Kowalska" albo "Zarząd firmy X". */
  client: string;
  /** Stanowisko i firma, opcjonalnie. */
  role?: string;
  /** Data spotkania do wyświetlenia, np. "10 grudnia 2026". */
  meeting: string;
  /** Do kiedy oferta jest aktualna, np. "31 grudnia 2026". */
  validUntil?: string;
  /** Nazwa programu, np. "Menedżer 2.0". */
  program: string;
  headline: string;
  intro: string[];
  stats?: { value: string; label: string }[];

  heard: {
    intro?: string;
    points: { title: string; body: string }[];
    quote?: string;
    goals?: string[];
  };

  answers?: { q: string; a: string[] }[];

  plan: {
    intro?: string;
    phases: { when: string; title: string; body: string }[];
    tools?: string[];
  };

  investment: {
    intro?: string;
    options: {
      name: string;
      price: string;
      note?: string;
      items: string[];
      featured?: boolean;
    }[];
    terms?: string[];
  };

  next: {
    intro: string;
    steps: string[];
  };

  recording?: { label: string; url: string };
};
