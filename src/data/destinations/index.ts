import { EXTRAS_AI } from "./extras-ai";
import { ORIGINAL } from "./original";
import { projectLatLonToPixel } from "./projection";
import type {
  ContinentDestinationsJson,
  ContinentId,
  DestinationEntry,
  PixelCoords,
} from "./types";

export const CONTINENT_IDS: readonly ContinentId[] = [
  "Africa",
  "Asia",
  "Oceania",
  "Europe",
  "NorthAmerica",
  "SouthAmerica",
] as const;

const VALID_CONTINENTS = new Set<string>(CONTINENT_IDS);
const TARGET_TOTAL_DESTINATIONS = 100;
const EXPECTED_PLACES_COUNT = 3;

export interface ResolvedDestination extends DestinationEntry {
  coords: PixelCoords;
}

function normalizeCityKey(continent: string, city: string): string {
  return `${continent}::${city.trim().toLowerCase()}`;
}

function validateDestination(entry: DestinationEntry, index: number): void {
  const label = `Destination[${index}] (${entry.continent} / ${entry.city})`;

  if (!VALID_CONTINENTS.has(entry.continent)) {
    throw new Error(`${label}: invalid continent "${entry.continent}"`);
  }
  if (typeof entry.city !== "string" || entry.city.trim().length === 0) {
    throw new Error(`${label}: city must be a non-empty string`);
  }
  if (typeof entry.country !== "string" || entry.country.trim().length === 0) {
    throw new Error(`${label}: country must be a non-empty string`);
  }
  if (
    !Array.isArray(entry.interest) ||
    entry.interest.length === 0 ||
    entry.interest.some((item) => typeof item !== "string" || item.trim().length === 0)
  ) {
    throw new Error(`${label}: interest must be a non-empty array of strings`);
  }
  if (!Number.isFinite(entry.tripTime) || entry.tripTime <= 0) {
    throw new Error(`${label}: tripTime must be a finite positive number`);
  }
  if (!Number.isFinite(entry.stayTime) || entry.stayTime <= 0) {
    throw new Error(`${label}: stayTime must be a finite positive number`);
  }
  if (typeof entry.weather !== "string" || entry.weather.trim().length === 0) {
    throw new Error(`${label}: weather must be a non-empty string`);
  }
  if (typeof entry.farForMe !== "string" || entry.farForMe.trim().length === 0) {
    throw new Error(`${label}: farForMe must be a non-empty string`);
  }
  if (!Number.isFinite(entry.lat) || !Number.isFinite(entry.lon)) {
    throw new Error(`${label}: lat and lon must be finite numbers`);
  }
  if (
    !Array.isArray(entry.placesToVisit) ||
    entry.placesToVisit.length !== EXPECTED_PLACES_COUNT
  ) {
    throw new Error(
      `${label}: placesToVisit must contain exactly ${EXPECTED_PLACES_COUNT} items`,
    );
  }
  for (const [placeIdx, place] of entry.placesToVisit.entries()) {
    if (
      typeof place.placeName !== "string" ||
      place.placeName.trim().length === 0 ||
      typeof place.description !== "string" ||
      place.description.trim().length === 0
    ) {
      throw new Error(
        `${label}: placesToVisit[${placeIdx}] must have non-empty placeName and description`,
      );
    }
  }
}

function mergeAndValidateDestinations(): ResolvedDestination[] {
  const seenKeys = new Set<string>();
  const merged: DestinationEntry[] = [];

  for (const entry of ORIGINAL) {
    const key = normalizeCityKey(entry.continent, entry.city);
    if (seenKeys.has(key)) {
      throw new Error(
        `Duplicate destination in ORIGINAL: ${entry.continent} / ${entry.city}`,
      );
    }
    seenKeys.add(key);
    merged.push(entry);
  }

  for (const entry of EXTRAS_AI) {
    if (merged.length >= TARGET_TOTAL_DESTINATIONS) {
      break;
    }
    const key = normalizeCityKey(entry.continent, entry.city);
    if (seenKeys.has(key)) {
      continue;
    }
    seenKeys.add(key);
    merged.push(entry);
  }

  if (merged.length !== TARGET_TOTAL_DESTINATIONS) {
    throw new Error(
      `Expected ${TARGET_TOTAL_DESTINATIONS} merged destinations, got ${merged.length}`,
    );
  }

  const finalKeys = new Set<string>();
  const byContinent = new Map<ContinentId, Array<{ item: ResolvedDestination; order: number }>>();
  for (const continent of CONTINENT_IDS) {
    byContinent.set(continent, []);
  }

  merged.forEach((entry, index) => {
    validateDestination(entry, index);
    const key = normalizeCityKey(entry.continent, entry.city);
    if (finalKeys.has(key)) {
      throw new Error(
        `Duplicate destination after merge: ${entry.continent} / ${entry.city}`,
      );
    }
    finalKeys.add(key);

    const resolved: ResolvedDestination = {
      ...entry,
      coords: projectLatLonToPixel(entry.continent, entry.lat, entry.lon),
    };
    byContinent.get(entry.continent)?.push({ item: resolved, order: index });
  });

  const ordered: ResolvedDestination[] = [];
  for (const continent of CONTINENT_IDS) {
    const entries = byContinent.get(continent) ?? [];
    entries.sort((a, b) => {
      const rankA = a.item.rank ?? Number.MAX_SAFE_INTEGER;
      const rankB = b.item.rank ?? Number.MAX_SAFE_INTEGER;
      if (rankA !== rankB) {
        return rankA - rankB;
      }
      return a.order - b.order;
    });
    for (const entry of entries) {
      ordered.push(entry.item);
    }
  }

  return ordered;
}

export const ALL_DESTINATIONS: readonly ResolvedDestination[] =
  mergeAndValidateDestinations();

export function getDestinationsByContinent(
  continent: ContinentId,
): ResolvedDestination[] {
  return ALL_DESTINATIONS.filter((entry) => entry.continent === continent);
}

export function getContinentJson(
  continent: ContinentId,
): ContinentDestinationsJson {
  const result: ContinentDestinationsJson = {};
  for (const entry of getDestinationsByContinent(continent)) {
    result[entry.city] = {
      country: entry.country,
      interest: entry.interest,
      tripTime: entry.tripTime,
      stayTime: entry.stayTime,
      weather: entry.weather,
      farForMe: entry.farForMe,
      placesToVisit: entry.placesToVisit,
      coords: entry.coords,
      ...(entry.image ? { image: entry.image } : {}),
    };
  }
  return result;
}
