import type {
  CityData,
  GetCitiesSuccessResponse,
  PostCitySuccessResponse,
  BigDataCloudSuccessResponse,
} from "@/types";
import { REVERSE_GEOCODE_URL, DEFAULT_ERR_MSG } from "@/config";
import { sleep } from "@/utils";

// Fetching Cities from the Server
export async function getCities(): Promise<CityData[]> {
  await sleep();
  const res = await fetch("/api/cities");
  if (!res.ok) throw new Error(DEFAULT_ERR_MSG);
  const { data } = (await res.json()) as GetCitiesSuccessResponse;
  return data.cities;
}

// Fetching City Data from Big Data Cloud API
export async function getRawCityData(
  lat: number,
  lng: number
): Promise<BigDataCloudSuccessResponse> {
  await sleep();
  const url = `${REVERSE_GEOCODE_URL}?latitude=${lat}&longitude=${lng}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(DEFAULT_ERR_MSG);
  const data = (await res.json()) as BigDataCloudSuccessResponse;
  return data;
}

// Posting new City to the Server
export async function postCity(city: Omit<CityData, "id">): Promise<CityData> {
  await sleep();

  const res = await fetch("/api/cities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(city),
  });

  if (!res.ok) throw new Error(DEFAULT_ERR_MSG);
  const { data } = (await res.json()) as PostCitySuccessResponse;
  return data.city;
}
