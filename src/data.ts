/**
 * data.ts
 * Typed sample data for news, schedule and gallery.
 * In production, these would be fetched from an API.
 */

export interface NewsItem {
  id: string;
  category: "report" | "preview" | "club" | "win" | "loss";
  categoryLabel: string;
  date: string;          // ISO yyyy-mm-dd
  readTime: number;      // minutes
  title: string;
  excerpt: string;
  /** CSS background-image value */
  visual: string;
  featured?: boolean;
  wide?: boolean;
}

export interface Match {
  id: string;
  date: string;          // ISO
  time?: string;
  home: Team;
  away: Team;
  venue: string;
  status: "win" | "loss" | "upcoming";
  score?: { home: number; away: number };
}

export interface Team {
  abbr: string;
  name: string;
  city: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  visual: string;
  layout: "tall" | "wide" | "square" | "default";
}

/* ---------- NEWS ---------- */
export const newsItems: NewsItem[] = [
  {
    id: "n1",
    category: "win",
    categoryLabel: "Vítězství",
    date: "2026-04-12",
    readTime: 4,
    title: "Vítězná premiéra. Málo vídaný okamžik rozhodnul.",
    excerpt:
      "Vítězný vstup do sezóny za sebou mají šumperští Dietos, když první dubnovou sobotu na Tyršově stadionu porazili nováčka z Třebíče. Dramatický závěr rozhodl o třech bodech.",
    visual:
      "linear-gradient(135deg, #E31B23 0%, #B5141A 50%, #0A0A0A 100%)",
    featured: true,
  },
  {
    id: "n2",
    category: "preview",
    categoryLabel: "Preview",
    date: "2025-04-02",
    readTime: 3,
    title: "O víkendu startujeme a přivítáme nováčka z Třebíče.",
    excerpt:
      "Už první dubnový víkend vstoupí do kolotoče třetiligových střetnutí hráči Šumperk Dietos, kteří již znají přesný rozpis utkání pro sezónu 2025.",
    visual:
      "linear-gradient(135deg, #1C1C1C 0%, #2A2A2A 100%)",
    wide: true,
  },
  {
    id: "n3",
    category: "loss",
    categoryLabel: "Report",
    date: "2024-05-02",
    readTime: 5,
    title: "Dietos Golema nezdolali.",
    excerpt:
      "Utkání proti favoritovi ze Zlína skončilo o uplynulém víkendu jasným výsledkem hostujícího celku, kdy i přes obětavou snahu domácích bylo soupeři dovoleno pracovat.",
    visual:
      "linear-gradient(135deg, #0A0A0A 0%, #2A2A2A 60%, #1C1C1C 100%)",
  },
  {
    id: "n4",
    category: "club",
    categoryLabel: "Klub",
    date: "2024-04-18",
    readTime: 2,
    title: "Nábor juniorů — nové tváře vítány.",
    excerpt:
      "Otevřené tréninky probíhají každé úterý a čtvrtek od 18:00 na Tyršově stadionu. Přijďte si vyzkoušet americký fotbal.",
    visual:
      "linear-gradient(135deg, #E31B23 0%, #1C1C1C 100%)",
  },
  {
    id: "n5",
    category: "report",
    categoryLabel: "Report",
    date: "2024-03-28",
    readTime: 3,
    title: "Předsezónní camp přinesl tvrdou přípravu.",
    excerpt:
      "Tři dny, dvanáct tréninkových bloků a mnoho potu. Předsezónní camp v Jeseníkách prověřil kondici všech hráčů A-týmu.",
    visual:
      "linear-gradient(135deg, #2A2A2A 0%, #0A0A0A 100%)",
  },
];

/* ---------- SCHEDULE ---------- */
const TEAM_DIETOS: Team = { abbr: "DIE", name: "Dietos", city: "Šumperk" };

export const matches: Match[] = [
  {
    id: "m1",
    date: "2026-05-03",
    time: "15:00",
    home: { abbr: "HKR", name: "Dragons", city: "Hradec Králové" },
    away: TEAM_DIETOS,
    venue: "Hradec Králové, Slavia",
    status: "upcoming",
    //score: { home: 24, away: 17 },
  },
  {
    id: "m2",
    date: "2026-05-31",
    time: "15:00",
    home: TEAM_DIETOS,
    away: { abbr: "TŘI", name: "Sharks", city: "Třinec" },
    venue: "Tyršův stadion",
    status: "upcoming",
  },
  {
    id: "m3",
    date: "2025-05-10",
    time: "15:00",
    home: TEAM_DIETOS,
    away: { abbr: "TEP", name: "Nordians", city: "Teplice" },
    venue: "Tyršův stadion",
    status: "upcoming",
  },
  {
    id: "m4",
    date: "2026-06-13",
    time: "14:00",
    home: { abbr: "ZLÍ", name: "Golems", city: "Zlín" },
    away: TEAM_DIETOS,
    venue: "Stadión mládeže",
    status: "upcoming",
  },
  
];

/* ---------- GALLERY ---------- */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    caption: "Kickoff · Dietos vs Třebíč",
    visual: "linear-gradient(135deg, #E31B23 0%, #0A0A0A 100%)",
    layout: "tall",
  },
  {
    id: "g2",
    caption: "Tým před zápasem",
    visual: "linear-gradient(135deg, #1C1C1C 0%, #E31B23 100%)",
    layout: "wide",
  },
  {
    id: "g3",
    caption: "Quarterback v akci",
    visual: "linear-gradient(135deg, #2A2A2A 0%, #1C1C1C 100%)",
    layout: "square",
  },
  {
    id: "g4",
    caption: "Touchdown celebration",
    visual: "linear-gradient(135deg, #B5141A 0%, #0A0A0A 100%)",
    layout: "square",
  },
  {
    id: "g5",
    caption: "Fanoušci na tribuně",
    visual: "linear-gradient(135deg, #0A0A0A 0%, #2A2A2A 100%)",
    layout: "wide",
  },
  {
    id: "g6",
    caption: "Trénink — úterý",
    visual: "linear-gradient(135deg, #E31B23 0%, #1C1C1C 100%)",
    layout: "square",
  },
  {
    id: "g7",
    caption: "Helma #07",
    visual: "linear-gradient(135deg, #1C1C1C 0%, #0A0A0A 100%)",
    layout: "square",
  },
];
