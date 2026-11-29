export type ClimateType =
  | "arctic"
  | "tropical"
  | "temperate"
  | "mediterranean"
  | "alpine";

export const validCircles = ["doubleRing", "smallRing", "bigRing"] as const;
export type RingType = (typeof validCircles)[number];

export interface CityMotif {
  climate: ClimateType;
  climateLabel: string;
  tempWidth: string;
  mainColor: string;
  secondaryColor: string;
  dotPattern: 1 | 2 | 3 | 4;
  ring: RingType;
}

/**
 * Monochrome line-art climate icons recreated from the original Adobe XD design.
 */
export const CLIMATE_ICONS: Record<ClimateType, string> = {
  arctic: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="24" cy="14" r="5"/>
    <path d="M24 5v2M24 21v2M15 14h2M31 14h2M17.6 7.6l1.4 1.4M29 19l1.4 1.4M30.4 7.6L29 9M19 19l-1.4 1.4"/>
    <path d="M6 27l8-6 7 5 6-5 15 6"/>
    <path d="M4 33h40"/>
    <path d="M8 38h14M26 33l-5 9M32 33l-5 9M38 33l-5 9"/>
  </svg>`,
  tropical: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M24 38V18"/>
    <path d="M24 18c-5-5-12-4-15 1 5-1 10 0 15-1z"/>
    <path d="M24 18c5-5 12-4 15 1-5-1-10 0-15-1z"/>
    <path d="M24 18c-3-7-9-9-13-7 4 2 8 4 13 7z"/>
    <path d="M24 18c3-7 9-9 13-7-4 2-8 4-13 7z"/>
    <path d="M24 18c-2 4-4 8-3 12"/>
    <path d="M8 40c5-3 27-3 32 0"/>
    <path d="M6 43h36"/>
  </svg>`,
  temperate: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 13h10M26 10h10M18 17h14"/>
    <path d="M14 35v-7M14 28c-4 0-6-3-5-6 1-3 5-4 8-2 2-3 7-3 9 1 3-1 6 2 5 5-1 2-3 2-5 2"/>
    <path d="M31 35v-6M26 29c-2-3 1-7 5-7s7 3 6 7h-11z"/>
    <path d="M6 38h36"/>
  </svg>`,
  mediterranean: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="24" cy="17" r="6"/>
    <path d="M24 6v3M13 17h3M32 17h3M16.2 9.2l2.1 2.1M29.7 11.3l2.1-2.1"/>
    <path d="M6 31c6-5 12-5 18 0s12 5 18 0"/>
    <path d="M6 38c6-3 12-3 18 0s12 3 18 0"/>
  </svg>`,
  alpine: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 38L19 14l9 15 5-8 10 17H5z"/>
    <path d="M14.5 22l4.5 3 4.5-3"/>
    <path d="M30 26l3 2 3.5-2"/>
    <circle cx="35" cy="11" r="3"/>
  </svg>`,
};

const CLIMATE_META: Record<
  ClimateType,
  {
    label: string;
    tempWidth: string;
    mainColor: string;
    secondaryColor: string;
  }
> = {
  arctic: {
    label: "Arctic / Polar",
    tempWidth: "35%",
    mainColor: "#3498db",
    secondaryColor: "#99d6ff",
  },
  alpine: {
    label: "Continental / Alpine",
    tempWidth: "45%",
    mainColor: "#00aaff",
    secondaryColor: "#b3e5fc",
  },
  temperate: {
    label: "Temperate / Four-Season",
    tempWidth: "60%",
    mainColor: "#732d91",
    secondaryColor: "#c58be0",
  },
  mediterranean: {
    label: "Mediterranean / Arid",
    tempWidth: "78%",
    mainColor: "#5b2273",
    secondaryColor: "#add8e6",
  },
  tropical: {
    label: "Tropical / Coastal",
    tempWidth: "90%",
    mainColor: "#008cba",
    secondaryColor: "#7fd8f5",
  },
};

const CITY_CLIMATE_MAP: Record<string, ClimateType> = {
  reykjavik: "arctic",
  ushuaia: "arctic",
  "quebec city": "alpine",
  montreal: "alpine",
  toronto: "alpine",
  chicago: "alpine",
  berlin: "alpine",
  vienna: "alpine",
  prague: "alpine",
  budapest: "alpine",
  stockholm: "alpine",
  copenhagen: "alpine",
  kathmandu: "alpine",
  "la paz": "alpine",
  cusco: "alpine",
  "machu picchu": "alpine",
  quito: "alpine",
  queenstown: "alpine",
  bogota: "alpine",
  paris: "temperate",
  london: "temperate",
  amsterdam: "temperate",
  edinburgh: "temperate",
  dublin: "temperate",
  "new york city": "temperate",
  vancouver: "temperate",
  seattle: "temperate",
  "san francisco": "temperate",
  "washington, d.c.": "temperate",
  tokyo: "temperate",
  kyoto: "temperate",
  seoul: "temperate",
  beijing: "temperate",
  shanghai: "temperate",
  melbourne: "temperate",
  auckland: "temperate",
  hobart: "temperate",
  canberra: "temperate",
  "buenos aires": "temperate",
  montevideo: "temperate",
  santiago: "temperate",
  rome: "mediterranean",
  barcelona: "mediterranean",
  madrid: "mediterranean",
  lisbon: "mediterranean",
  athens: "mediterranean",
  istanbul: "mediterranean",
  florence: "mediterranean",
  venice: "mediterranean",
  "los angeles": "mediterranean",
  "las vegas": "mediterranean",
  "mexico city": "mediterranean",
  guadalajara: "mediterranean",
  oaxaca: "mediterranean",
  cairo: "mediterranean",
  luxor: "mediterranean",
  marrakech: "mediterranean",
  fes: "mediterranean",
  tunis: "mediterranean",
  "cape town": "mediterranean",
  windhoek: "mediterranean",
  dubai: "mediterranean",
  petra: "mediterranean",
  samarkand: "mediterranean",
  jaipur: "mediterranean",
  delhi: "mediterranean",
  perth: "mediterranean",
  adelaide: "mediterranean",
  sydney: "mediterranean",
  lima: "mediterranean",
  mendoza: "mediterranean",
  "rio de janeiro": "tropical",
  cartagena: "tropical",
  salvador: "tropical",
  medellin: "tropical",
  cancun: "tropical",
  havana: "tropical",
  "new orleans": "tropical",
  bangkok: "tropical",
  singapore: "tropical",
  "hong kong": "tropical",
  hanoi: "tropical",
  "siem reap": "tropical",
  "kuala lumpur": "tropical",
  ubud: "tropical",
  mumbai: "tropical",
  taipei: "tropical",
  nairobi: "tropical",
  lagos: "tropical",
  "zanzibar city": "tropical",
  accra: "tropical",
  "addis ababa": "tropical",
  dakar: "tropical",
  "victoria falls": "tropical",
  kigali: "tropical",
  brisbane: "tropical",
  darwin: "tropical",
  cairns: "tropical",
  "gold coast": "tropical",
  nadi: "tropical",
};

const ALL_CLIMATES: readonly ClimateType[] = [
  "arctic",
  "alpine",
  "temperate",
  "mediterranean",
  "tropical",
];

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777219);
  }
  return hash >>> 0;
}

export function getCityMotif(seed: string): CityMotif {
  const normalized = (seed || "destination").trim().toLowerCase();
  const hash = hashSeed(normalized);
  const climate: ClimateType =
    CITY_CLIMATE_MAP[normalized] ??
    ALL_CLIMATES[hash % ALL_CLIMATES.length] ??
    "temperate";
  const meta = CLIMATE_META[climate];
  const dotPattern = (((hash >>> 4) % 4) + 1) as 1 | 2 | 3 | 4;
  const ring = validCircles[(hash >>> 8) % validCircles.length] ?? "doubleRing";

  return {
    climate,
    climateLabel: meta.label,
    tempWidth: meta.tempWidth,
    mainColor: meta.mainColor,
    secondaryColor: meta.secondaryColor,
    dotPattern,
    ring,
  };
}
