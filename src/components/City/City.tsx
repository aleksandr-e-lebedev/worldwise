import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";

import Spinner from "@/components/Spinner";
import Message from "@/components/Message";
import Button from "@/components/Button";

import { useCities, useCitiesDispatch } from "@/contexts/CitiesContext";
import { getCity } from "@/api/cities";
import { DEFAULT_ERR_MSG } from "@/config";

import styles from "./City.module.css";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));
}

export default function City() {
  // Global State
  const { status, selectedCity, error } = useCities();
  const dispatch = useCitiesDispatch();

  // Navigation State and Manipulations
  const { cityId } = useParams();
  const navigate = useNavigate();

  // Derived Global State (for readability)
  const isLoading = status === "pending";
  const isFailed = status === "failed";

  // Fetching City by ID from the Server
  useEffect(() => {
    async function fetchCity(id: string) {
      try {
        dispatch({ type: "city/fetching_started" });
        const data = await getCity(id);
        dispatch({ type: "city/fetched", payload: data });
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "city/fetching_failed", payload: err });
        } else {
          dispatch({
            type: "city/fetching_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    if ((!selectedCity || selectedCity.id !== cityId) && cityId) {
      void fetchCity(cityId);
    }
  }, [dispatch, cityId, selectedCity]);

  if (isLoading) {
    return <Spinner />;
  }

  if (isFailed || !selectedCity) {
    // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
    return <Message message={error?.message || DEFAULT_ERR_MSG} />;
  }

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
