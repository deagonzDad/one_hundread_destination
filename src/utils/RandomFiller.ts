const MOTIF_PALETTE: ReadonlyArray<readonly [string, string]> = [
  ["#3498db", "#99d6ff"],
  ["#732d91", "#c58be0"],
  ["#008cba", "#7fd8f5"],
  ["#5b2273", "#add8e6"],
  ["#00aaff", "#b3e5fc"],
];

export const validCircles = ["doubleRing", "smallRing", "bigRing"] as const;

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777219);
  }
  return hash >>> 0;
}

export function getCityMotif(seed: string) {
  const hash = hashSeed(seed || "destination");
  const pair = MOTIF_PALETTE[hash % MOTIF_PALETTE.length] ?? MOTIF_PALETTE[0]!;
  const [mainColor, secondaryColor] = pair;
  const dotPattern = ((hash >>> 4) % 4) + 1;
  const ring = validCircles[(hash >>> 8) % validCircles.length] ?? "doubleRing";
  return { mainColor, secondaryColor, dotPattern, ring };
}
