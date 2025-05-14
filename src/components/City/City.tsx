import { useNavigate } from "react-router";

import Button from "@/components/Button";
import type { CityData } from "@/types";
import styles from "./City.module.css";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));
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

export default function City() {
  const navigate = useNavigate();

  const selectedCity: CityData = TEMP_SELECTED_CITY;
  const { name, emoji, date, notes } = selectedCity;

  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6 className={styles.subtitle}>City name</h6>
        <h3 className={styles.title}>
          <span>{emoji}</span> {name}
        </h3>
      </div>

      <div className={styles.row}>
        <h6 className={styles.subtitle}>You went to {name} on</h6>
        {date ? (
          <p className={styles.text}>{formatDate(new Date(date))}</p>
        ) : null}
      </div>

      {notes && (
        <div className={styles.row}>
          <h6 className={styles.subtitle}>Your notes</h6>
          <p className={styles.text}>{notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6 className={styles.subtitle}>Learn more</h6>
        <a
          className={styles.link}
          href={`https://en.wikipedia.org/wiki/${name}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Check out {name} on Wikipedia &rarr;
        </a>
      </div>

      <div>
        <Button
          type="button"
          variant="back"
          onClick={() => void navigate("/app/cities")}
        >
          &larr; Back
        </Button>
      </div>
    </div>
  );
}
