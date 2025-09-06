import { useEffect } from "react";
import { Link } from "react-router";

import Spinner from "@/components/Spinner";
import Message from "@/components/Message";

import type { CityData } from "@/types";
import { useCities, useCitiesDispatch } from "@/contexts/CitiesContext";
import { getCities, deleteCity } from "@/api/cities";
import { DEFAULT_ERR_MSG, EMPTY_CITIES_MSG } from "@/config";

import styles from "./CityList.module.css";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

interface CityItemProps {
  city: CityData;
}

function CityItem({ city }: CityItemProps) {
  const { name, emoji, date, position, id } = city;
  const { lat, lng } = position;

  // Global State
  const { selectedCity } = useCities();
  const dispatch = useCitiesDispatch();

  const cityIsSelectedCity = id === selectedCity?.id;

  // Deleting City from the Server
  function handleDeleteButtonClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    async function fetchCitites() {
      try {
        dispatch({ type: "cities/fetching_started" });
        const data = await getCities();
        dispatch({ type: "cities/fetched", payload: data });
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "cities/fetching_failed", payload: err });
        } else {
          dispatch({
            type: "cities/fetching_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    async function deleteCityById() {
      try {
        dispatch({ type: "city/deleting_started" });
        await deleteCity(id);
        dispatch({ type: "city/deleted", payload: id });
        await fetchCitites(); // After deleting smthg from Remote State we need to fetch updated data again
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "city/deleting_failed", payload: err });
        } else {
          dispatch({
            type: "city/deleting_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    void deleteCityById();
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
  // Global State
  const { status, cities, error } = useCities();
  const dispatch = useCitiesDispatch();

  // Derived Global State (for readability)
  const isLoading = status === "pending";

  // Fetching Cities from the Server
  useEffect(() => {
    async function fetchCitites() {
      try {
        dispatch({ type: "cities/fetching_started" });
        const data = await getCities();
        dispatch({ type: "cities/fetched", payload: data });
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "cities/fetching_failed", payload: err });
        } else {
          dispatch({
            type: "cities/fetching_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    if (cities.length === 0) {
      void fetchCitites();
    }
  }, [dispatch, cities.length]);

  if (isLoading) {
    return <Spinner />;
  }

  if (error) {
    return <Message message={error.message || DEFAULT_ERR_MSG} />;
  }

  if (!cities.length) {
    return <Message message={EMPTY_CITIES_MSG} />;
  }

  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}
