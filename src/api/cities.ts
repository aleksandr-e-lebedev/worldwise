import type { CityData, GetCitiesSuccessResponse } from "@/types";
import { DEFAULT_ERR_MSG } from "@/config";
import { sleep } from "@/utils";

// Fetching Cities from the Server
export async function getCities(): Promise<CityData[]> {
  await sleep();
  const res = await fetch("/api/cities");
  if (!res.ok) throw new Error(DEFAULT_ERR_MSG);
  const { data } = (await res.json()) as GetCitiesSuccessResponse;
  return data.cities;
}
