import { useMemo } from "react";
import { useSearchParams } from "react-router";

interface Position {
  lat: number;
  lng: number;
}

export function useUrlPosition(): Position | null {
  const [searchParams] = useSearchParams();

  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  const position = useMemo(() => {
    if (lat === null || lng === null) {
      return null;
    }

    return {
      lat: Number(lat),
      lng: Number(lng),
    };
  }, [lat, lng]);

  return position;
}
