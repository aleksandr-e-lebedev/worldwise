import { Link } from "react-router";

import type { CityData } from "@/types";
import { tempCities } from "@/data/tempCities";

import styles from "./CityList.module.css";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const TEMP_SELECTED_CITY: CityData = {
  name: "Lisbon",
  country: "Portugal",
  emoji: "🇵🇹",
  date: "2027-10-31T15:59:59.138Z",
  notes: "My favorite city so far!",
  position: {
    lat: 38.727881642324164,
    lng: -9.140900099907554,
  },
  id: "73930385",
};

interface CityItemProps {
  city: CityData;
}

function CityItem({ city }: CityItemProps) {
  const { name, emoji, date, position, id } = city;
  const { lat, lng } = position;

  const selectedCity: CityData | null = TEMP_SELECTED_CITY;

  const cityIsSelectedCity = id === selectedCity?.id;

  function handleDeleteButtonClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    return;
  }

  return (
    <li>
      <Link
        to={`${id}/?lat=${lat}&lng=${lng}`}
        className={
          cityIsSelectedCity
            ? `${styles.cityItem} ${styles["cityItem--active"]}`
            : styles.cityItem
        }
      >
        <span className={styles.emoji}>{emoji}</span>
        <h3 className={styles.name}>{name}</h3>
        <time dateTime="" className={styles.date}>
          ({formatDate(new Date(date))})
        </time>
        <button
          type="button"
          className={styles.deleteButton}
          onClick={handleDeleteButtonClick}
        >
          &times;
        </button>
      </Link>
    </li>
  );
}

export default function CityList() {
  const cities: CityData[] = tempCities;

  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}
