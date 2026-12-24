/** Pages linked from e-books and older materials: /konsultacje, /kurs, /lider-bez-blokad. */
import type { Locale } from "@/i18n/routing";

export const courseUrl = "https://panel.lukaszchomicz.pl/next/public/catalog/product/droga-lidera";

const pl = {
  consultation: {
    title: "Bezpłatna konsultacja",
    lede: "Porozmawiajmy o Twoim kolejnym kroku. Wybierz termin, który Ci pasuje, i przyjdź z jedną konkretną sytuacją.",
    note: "Rozmowa online. Termin wybierasz w kalendarzu.",
  },
  course: {
    title: "Droga Lidera",
    lede: "12-miesięczny program dla specjalistów, którzy chcą przejść do roli lidera lub menedżera.",
    heading: "Jak wygląda program",
    points: ["jeden moduł wideo w każdym miesiącu", "ćwiczenia praktyczne", "szablony do wykorzystania w pracy"],
    plans: "Warianty i aktualne ceny znajdziesz na stronie kursu.",
    action: "Zobacz kurs i warianty",
  },
  leader: {
    title: "Lider bez blokad. Przyciągaj, a nie goń",
    lede: "Dwudniowy warsztat dla liderów i przedsiębiorców. 19-20 lutego 2027, Bielsko-Biała.",
    programTitle: "Program",
    days: [
      {
        title: "Dzień 1: Lider bez ograniczeń (Łukasz Dylik)",
        points: ["schematy i przekonania, które Cię hamują", "osobista kotwica zasobów i wartości", "wystąpienia publiczne i elevator pitch", "regulacja napięcia w ciele, proces transowy i praca z metaforą"],
      },
      {
        title: "Dzień 2: Lider, który przyciąga (Łukasz Chomicz)",
        points: ["mapa wpływu", "networking bez nachalności", "przedstawienie kierunku zespołowi", "podejmowanie decyzji i plan działania na piśmie"],
      },
    ],
    priceTitle: "Cena i co dostajesz",
    price: "3979 zł netto",
    included: ["dwa dni szkolenia na żywo z ćwiczeniami", "dwie sesje Mastermind online, po około 240 minut", "analiza studium przypadku", "około 8 godzin dodatkowej pracy online"],
    formTitle: "Zarezerwuj miejsce",
    formBody: "Liczba miejsc jest ograniczona. Po wysłaniu formularza dostaniesz szczegóły płatności i organizacji.",
    formTopic: "Lider bez blokad - rezerwacja miejsca",
    formSubmit: "Rezerwuję miejsce",
  },
};

const en: typeof pl = {
  consultation: {
    title: "Free consultation",
    lede: "Let's talk about your next step. Pick a time that suits you and bring one real situation.",
    note: "Online call. You choose the slot in the calendar.",
  },
  course: {
    title: "The Leader's Path (Droga Lidera)",
    lede: "A 12-month programme, in Polish, for specialists moving into a leader or manager role.",
    heading: "How it works",
    points: ["one video module each month", "practical exercises", "templates to use at work"],
    plans: "Plans and current prices are on the course page.",
    action: "See the course and plans",
  },
  leader: {
    title: "Leader without blocks. Attract, don't chase",
    lede: "A two-day workshop in Polish for leaders and entrepreneurs. 19-20 February 2027, Bielsko-Biała.",
    programTitle: "Programme",
    days: [
      {
        title: "Day 1: Leader without limits (Łukasz Dylik)",
        points: ["patterns and beliefs that hold you back", "a personal resource anchor and values", "public speaking and elevator pitch", "body regulation, a trance process and metaphor work"],
      },
      {
        title: "Day 2: The leader who attracts (Łukasz Chomicz)",
        points: ["influence map", "networking without chasing", "presenting direction to your team", "decision-making and a written action plan"],
      },
    ],
    priceTitle: "Price and what you get",
    price: "PLN 3,979 net",
    included: ["two days of in-person training with exercises", "two online Mastermind sessions of about 240 minutes each", "a case study analysis", "about 8 hours of extra online work"],
    formTitle: "Book your place",
    formBody: "Places are limited. After you send the form you will receive payment and organisational details.",
    formTopic: "Leader without blocks - booking",
    formSubmit: "Book my place",
  },
};

export const landing: Record<Locale, typeof pl> = { pl, en };
