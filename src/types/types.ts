/* Server and Global State */

export interface Position {
  lat: number;
  lng: number;
}

export interface CityData {
  name: string;
  country: string;
  emoji: string;
  date: string;
  notes: string;
  position: Position;
  id: string;
}

export type ServerData = CityData[];
