import { POSITION_NAME_MAP } from "@constants/worldMapConstants";

export function generateUrl(path: string): string {
  const baseUrl = import.meta.env.BASE_URL;
  const cleanPath = path.startsWith("/") ? path.substring(1) : path;
  return `${baseUrl}${cleanPath}`;
}

export function slugifyCity(city: string): string {
  return city
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getContinentKey(continent: string): string | undefined {
  const normalized = continent.trim().toLowerCase();
  if (normalized === "australia") {
    return "au";
  }

  for (const [key, value] of Object.entries(POSITION_NAME_MAP)) {
    if (
      key.toLowerCase() === normalized ||
      value.continentImg.toLowerCase() === normalized ||
      value.name.toLowerCase() === normalized
    ) {
      return key;
    }
  }

  return undefined;
}

export function generateDestinationUrl(continent: string, city: string): string {
  const continentKey = getContinentKey(continent);
  const citySlug = slugifyCity(city);
  if (!continentKey || !citySlug) {
    return generateUrl("/continents/");
  }
  return generateUrl(`/continents/${continentKey}/${citySlug}/`);
}

export const GetFile = async (path: string) => {
  const url = generateUrl(path);
  return await fetch(url);
};

export const GetJson = async (path: string) => {
  const cleanPath = path.replace(/^\/+|\/+$/g, "");
  let response = await GetFile(`/${cleanPath}/`);
  if (!response.ok) {
    response = await GetFile(`/${cleanPath}`);
  }
  return await response.json();
};
