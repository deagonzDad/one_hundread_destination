export type ContinentId =
  | "Africa"
  | "Asia"
  | "Oceania"
  | "Europe"
  | "NorthAmerica"
  | "SouthAmerica";

export interface PlaceToVisit {
  placeName: string;
  description: string;
}

export interface DestinationEntry {
  continent: ContinentId;
  city: string;
  country: string;
  interest: string[];
  tripTime: number;
  stayTime: number;
  weather: string;
  farForMe: string;
  placesToVisit: PlaceToVisit[];
  lat: number;
  lon: number;
  rank?: number;
  image?: string;
}

export type DestinationSource = DestinationEntry;

export interface PixelCoords {
  x: string;
  y: string;
}

export interface LegacyCityData {
  country: string;
  interest: string[];
  tripTime: number;
  stayTime: number;
  weather: string;
  farForMe: string;
  placesToVisit: PlaceToVisit[];
  coords: PixelCoords;
  image?: string;
}

export type ContinentDestinationsJson = Record<string, LegacyCityData>;
