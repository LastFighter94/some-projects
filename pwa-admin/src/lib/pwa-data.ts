export type PwaStatus = "draft" | "active" | "disabled";

export type PwaRow = {
  id: number;
  name: string;
  domain: string;
  template: string;
  status: PwaStatus;
  tag: string;
  country: string;
  date: string;
};

export const PWA_ITEMS: PwaRow[] = [
  {
    id: 1,
    name: "HotCasino",
    domain: "hotcasino.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "US",
    date: "18 апр. 2026",
  },
  {
    id: 2,
    name: "LuckyBet",
    domain: "luckybet.com",
    template: "Default",
    status: "active",
    tag: "Gambling",
    country: "UK",
    date: "15 мая 2026",
  },
  {
    id: 3,
    name: "SpinPalace",
    domain: "spinpalace.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "CA",
    date: "22 июн. 2026",
  },
  {
    id: 4,
    name: "BetRoyal",
    domain: "betroyal.com",
    template: "Default",
    status: "active",
    tag: "Gambling",
    country: "AU",
    date: "10 июл. 2026",
  },
  {
    id: 5,
    name: "JackpotCity",
    domain: "jackpotcity.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "NZ",
    date: "18 авг. 2026",
  },
  {
    id: 6,
    name: "RoyalVegas",
    domain: "royalvegas.com",
    template: "Default",
    status: "active",
    tag: "Gambling",
    country: "IE",
    date: "25 сен. 2026",
  },
  {
    id: 7,
    name: "CasinoCruise",
    domain: "casinocruise.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "FI",
    date: "12 окт. 2026",
  },
  {
    id: 8,
    name: "Casumo",
    domain: "casinocruise.com",
    template: "Default",
    status: "active",
    tag: "Gambling",
    country: "NO",
    date: "30 ноя. 2026",
  },
  {
    id: 9,
    name: "Betway",
    domain: "betway.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "NL",
    date: "05 дек. 2026",
  },
  {
    id: 10,
    name: "MrBet",
    domain: "mrbet.com",
    template: "Default",
    status: "active",
    tag: "Gambling",
    country: "SE",
    date: "17 янв. 2027",
  },
  {
    id: 11,
    name: "Casumo",
    domain: "casumo.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "DK",
    date: "29 фев. 2027",
  },
  {
    id: 12,
    name: "PlayFortuna",
    domain: "playfortuna.com",
    template: "Default",
    status: "active",
    tag: "Gambling",
    country: "DE",
    date: "11 мар. 2027",
  },
  {
    id: 13,
    name: "GoldenStar",
    domain: "goldenstar.com",
    template: "Default",
    status: "disabled",
    tag: "Gambling",
    country: "AT",
    date: "02 апр. 2027",
  },
];

export function getPwaById(id: number): PwaRow | undefined {
  return PWA_ITEMS.find((p) => p.id === id);
}

/** Deterministic pseudo-id like "VLhn6LLVUTI" derived from the row id. */
export function makePwaCode(seed: number): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  let n = (seed * 2654435761) >>> 0;
  for (let i = 0; i < 11; i++) {
    out += chars[n % chars.length];
    n = (n * 1103515245 + 12345) >>> 0;
  }
  return out;
}

/** Mock tag list for the detail screen (mirrors the Figma mock). */
export function pwaTags(p: PwaRow): string[] {
  return [
    p.tag,
    p.country,
    p.tag,
    p.tag,
    p.tag,
    p.tag,
    p.country,
    p.country,
    p.country,
    p.country,
  ];
}
