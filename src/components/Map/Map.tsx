import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";

import Button from "@/components/Button";
import type { Position } from "@/types";
import { useCities } from "@/contexts/CitiesContext";
import { useGeolocation } from "@/hooks";

import styles from "./Map.module.css";

interface ChangeCenterProps {
  position: Position;
}

function ChangeCenter({ position }: ChangeCenterProps) {
  const map = useMap();
  map.setView(position);
  return null;
}

function DetectClick() {
  const navigate = useNavigate();

  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      void navigate(`/app/form/?lat=${lat}&lng=${lng}`);
    },
  });

  return null;
}

const defaultMapPosition: Position = {
  lat: 40.46635901755316,
  lng: -3.7133789062500004,
};

export default function Map() {
  // Global State
  const { cities } = useCities();

  // External Systems
  const geolocation = useGeolocation();

  // Local State
  const [mapPosition, setMapPosition] = useState(defaultMapPosition);

  // Sync Geolocation with Local State
  useEffect(() => {
    if (geolocation.position) {
      setMapPosition(geolocation.position);
    }
  }, [geolocation.position]);

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        className={styles.mapContainer}
        center={mapPosition}
        zoom={6}
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker key={city.id} position={city.position}>
            <Popup>
              <span>{city.emoji}</span> <span>{city.name}</span>
            </Popup>
          </Marker>
        ))}
        <ChangeCenter position={mapPosition} />
        <DetectClick />
      </MapContainer>

      <Button
        type="button"
        variant="position"
        onClick={geolocation.getPosition}
      >
        {geolocation.isLoading ? "Loading..." : "Use your position"}
      </Button>
    </div>
  );
}
