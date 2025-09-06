import type {
  CityData,
  GetCitiesSuccessResponse,
  PostCitySuccessResponse,
  GetCitySuccessResponse,
  GetCityFailedResponse,
  DeleteCityFailedResponse,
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

// Fetching City by its ID from the Server
export async function getCity(id: string): Promise<CityData> {
  await sleep();
  const res = await fetch(`/api/cities/${id}`);

  if (!res.ok) {
    const { message } = (await res.json()) as GetCityFailedResponse;
    throw new Error(message);
  }

  const { data } = (await res.json()) as GetCitySuccessResponse;
  return data.city;
}

// Deleting City from the Server
export async function deleteCity(id: string): Promise<null> {
  await sleep();

  const res = await fetch(`/api/cities/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const { message } = (await res.json()) as DeleteCityFailedResponse;
    throw new Error(message);
  }

  return null;
}
