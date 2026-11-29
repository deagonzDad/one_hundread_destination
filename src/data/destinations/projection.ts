import type { ContinentId, PixelCoords } from "./types";

type ControlPoint = readonly [px: number, py: number, lon: number, lat: number];
type FeatureVector = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
];

interface NaturalSize {
  width: number;
  height: number;
}

interface ContinentProjectionModel {
  naturalSize: NaturalSize;
  coeffX: number[];
  coeffY: number[];
}

const PREVIEW_WIDTH = 1200;
const PREVIEW_HEIGHT = 800;
const TERM_COUNT = 6;

export const CONTINENT_NATURAL_SIZES: Record<ContinentId, NaturalSize> = {
  Africa: { width: 2682, height: 1788 },
  Asia: { width: 3688, height: 2459 },
  Oceania: { width: 1907, height: 1271 },
  Europe: { width: 2140, height: 1427 },
  NorthAmerica: { width: 3918, height: 2612 },
  SouthAmerica: { width: 2962, height: 1974 },
};

const ASIA_ZOOM_CONTROL_POINTS: readonly ControlPoint[] = [
  [305, 855, 45, 12.8],
  [428, 780, 59.8, 22.4],
  [212, 668, 33, 28.5],
  [128, 590, 26.5, 39],
  [350, 510, 50, 46.5],
  [365, 648, 51, 37],
  [570, 525, 76, 46],
  [885, 430, 108, 54],
  [610, 895, 77.5, 8.2],
  [730, 765, 89, 22],
  [885, 885, 106, 9.5],
  [950, 1070, 110, -7.5],
  [1000, 720, 114, 22.3],
  [1000, 640, 121.8, 31],
  [855, 55, 104, 77.5],
  [1575, 240, 190, 66],
  [1210, 620, 139.8, 35.5],
  [1380, 390, 159, 54],
  [545, 150, 70, 72],
];

const CONTROL_POINTS: Record<ContinentId, readonly ControlPoint[]> = {
  Africa: [
    [608, 668, 18.4, -34.3],
    [377, 345, -17.4, 14.7],
    [818, 365, 51.3, 11.8],
    [448, 198, -5.8, 35.8],
    [553, 186, 10, 37.2],
    [707, 235, 32.3, 31.2],
    [550, 405, 9.5, 4],
    [427, 401, -7.7, 4.4],
    [810, 522, 49.3, -12],
    [609, 243, 19, 30.3],
    [700, 615, 31, -29.9],
    [780, 603, 45, -25.4],
  ],
  Europe: [
    [297, 343, -24, 65.5],
    [376, 347, -13.6, 65],
    [718, 270, 25.8, 71],
    [422, 598, -9.3, 43],
    [420, 655, -9, 37],
    [447, 661, -5.5, 36],
    [458, 545, -4.7, 48.4],
    [650, 130, 16, 78],
    [535, 415, 5.3, 59],
    [472, 600, -1.8, 43.4],
    [497, 510, 1.4, 51.1],
    [660, 665, 22.4, 36.6],
  ],
  NorthAmerica: [
    [285, 374, -168, 65.6],
    [330, 303, -156.5, 71.3],
    [649, 575, -80.8, 25.2],
    [612, 553, -89.2, 29.1],
    [593, 550, -95.0, 29.3],
    [640, 590, -82.4, 23.1],
    [770, 462, -52.7, 47.5],
    [808, 378, -44, 59.9],
    [590, 614, -95, 16.2],
    [615, 600, -86.8, 21.2],
    [540, 590, -110, 23],
    [470, 480, -124.6, 48.4],
    [690, 495, -70, 42],
  ],
  SouthAmerica: [
    [576, 224, -71.7, 12.3],
    [555, 236, -75.5, 10.4],
    [562, 238, -74.8, 10.9],
    [787, 332, -34.9, -7],
    [603, 650, -68, -55.5],
    [522, 336, -81.2, -4.7],
    [522, 322, -81.0, -2.2],
    [603, 397, -70.3, -18.4],
    [728, 432, -42, -23],
    [662, 505, -57, -36],
    [475, 225, -82.9, 8.3],
    [690, 300, -50, 0],
  ],
  Oceania: [
    [544, 185, 142.5, -10.7],
    [207, 357, 113.5, -24.8],
    [237, 503, 115.1, -34.3],
    [689, 408, 153.6, -28.6],
    [605, 541, 146.4, -39.1],
    [620, 606, 146.8, -43.6],
    [938, 473, 172.7, -34.4],
    [870, 638, 167.5, -46.2],
    [976, 248, 177.8, -17.8],
    [523, 90, 141, -2.6],
    [425, 204, 132.6, -11.5],
    [402, 215, 130.85, -12.46],
  ],
  Asia: ASIA_ZOOM_CONTROL_POINTS.map(([x, y, lon, lat]) => [
    200 + x / 2,
    150 + y / 2,
    lon,
    lat,
  ]),
};

function normalizeLon(continent: ContinentId, lon: number): number {
  if ((continent === "Asia" || continent === "Oceania") && lon < 0) {
    return lon + 360;
  }
  return lon;
}

function buildFeatures(lat: number, lon: number): FeatureVector {
  const a = lon / 100;
  const b = lat / 100;
  return [1, a, b, a * a, b * b, a * b];
}

function solveLinearSystem(matrix: number[][], rhs: number[]): number[] {
  const n = rhs.length;
  const a = matrix.map((row) => [...row]);
  const b = [...rhs];

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxVal = Math.abs(a[col]?.[col] ?? 0);

    for (let row = col + 1; row < n; row++) {
      const candidate = Math.abs(a[row]?.[col] ?? 0);
      if (candidate > maxVal) {
        maxVal = candidate;
        pivotRow = row;
      }
    }

    if (pivotRow !== col) {
      const tmpRow = a[col]!;
      a[col] = a[pivotRow]!;
      a[pivotRow] = tmpRow;

      const tmpVal = b[col]!;
      b[col] = b[pivotRow]!;
      b[pivotRow] = tmpVal;
    }

    const pivot = a[col]?.[col] ?? 0;
    if (Math.abs(pivot) < 1e-12) {
      throw new Error("Singular normal matrix in projection fit");
    }

    for (let row = col + 1; row < n; row++) {
      const factor = (a[row]?.[col] ?? 0) / pivot;
      const targetRow = a[row]!;
      const pivotRowData = a[col]!;
      for (let k = col; k < n; k++) {
        targetRow[k] = (targetRow[k] ?? 0) - factor * (pivotRowData[k] ?? 0);
      }
      b[row] = (b[row] ?? 0) - factor * (b[col] ?? 0);
    }
  }

  const solution = new Array<number>(n).fill(0);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row] ?? 0;
    const rowData = a[row]!;
    for (let col = row + 1; col < n; col++) {
      sum -= (rowData[col] ?? 0) * (solution[col] ?? 0);
    }
    solution[row] = sum / (rowData[row] ?? 1);
  }

  return solution;
}

function fitContinentModel(continent: ContinentId): ContinentProjectionModel {
  const points = CONTROL_POINTS[continent];
  const naturalSize = CONTINENT_NATURAL_SIZES[continent];

  const normalMatrix: number[][] = Array.from({ length: TERM_COUNT }, () =>
    new Array<number>(TERM_COUNT).fill(0),
  );
  const rhsX = new Array<number>(TERM_COUNT).fill(0);
  const rhsY = new Array<number>(TERM_COUNT).fill(0);

  for (const [px, py, rawLon, lat] of points) {
    const lon = normalizeLon(continent, rawLon);
    const features = buildFeatures(lat, lon);
    const tx = px / PREVIEW_WIDTH;
    const ty = py / PREVIEW_HEIGHT;

    for (let r = 0; r < TERM_COUNT; r++) {
      const fr = features[r] ?? 0;
      const row = normalMatrix[r]!;
      for (let c = 0; c < TERM_COUNT; c++) {
        row[c] = (row[c] ?? 0) + fr * (features[c] ?? 0);
      }
      rhsX[r] = (rhsX[r] ?? 0) + fr * tx;
      rhsY[r] = (rhsY[r] ?? 0) + fr * ty;
    }
  }

  return {
    naturalSize,
    coeffX: solveLinearSystem(normalMatrix, rhsX),
    coeffY: solveLinearSystem(normalMatrix, rhsY),
  };
}

function dot(coeffs: readonly number[], features: FeatureVector): number {
  let sum = 0;
  for (let i = 0; i < TERM_COUNT; i++) {
    sum += (coeffs[i] ?? 0) * (features[i] ?? 0);
  }
  return sum;
}

const PROJECTION_MODELS: Record<ContinentId, ContinentProjectionModel> = {
  Africa: fitContinentModel("Africa"),
  Asia: fitContinentModel("Asia"),
  Oceania: fitContinentModel("Oceania"),
  Europe: fitContinentModel("Europe"),
  NorthAmerica: fitContinentModel("NorthAmerica"),
  SouthAmerica: fitContinentModel("SouthAmerica"),
};

/**
 * Projects geographic coordinates (latitude, longitude) to pixel coordinates
 * on the continent's natural-resolution map image.
 */
export function projectLatLonToNumericPixel(
  continent: ContinentId,
  lat: number,
  lon: number,
): { x: number; y: number } {
  const model = PROJECTION_MODELS[continent];
  const normalizedLon = normalizeLon(continent, lon);
  const features = buildFeatures(lat, normalizedLon);

  const fx = dot(model.coeffX, features);
  const fy = dot(model.coeffY, features);

  return {
    x: Math.round(fx * model.naturalSize.width),
    y: Math.round(fy * model.naturalSize.height),
  };
}

/**
 * Projects geographic coordinates (latitude, longitude) to stringified pixel
 * coordinates matching the legacy JSON `coords` shape.
 */
export function projectLatLonToPixel(
  continent: ContinentId,
  lat: number,
  lon: number,
): PixelCoords {
  const { x, y } = projectLatLonToNumericPixel(continent, lat, lon);
  return {
    x: String(x),
    y: String(y),
  };
}
