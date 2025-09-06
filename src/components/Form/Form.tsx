import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import DatePicker from "react-datepicker";

import Spinner from "@/components/Spinner";
import Message from "@/components/Message";
import Label from "@/components/Label";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";
import Button from "@/components/Button";

import type { CityData } from "@/types";
import { useCities, useCitiesDispatch } from "@/contexts/CitiesContext";
import { useUrlPosition } from "@/hooks";
import { getCities, getRawCityData, postCity } from "@/api/cities";
import { DEFAULT_ERR_MSG } from "@/config";

import "react-datepicker/dist/react-datepicker.css";
import styles from "./Form.module.css";

function convertToEmoji(countryCode: string) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

type RequestStatus = "idle" | "pending" | "success" | "failed";

export default function Form() {
  // Remote State from Big Data Cloud API
  const [status, setStatus] = useState<RequestStatus>("idle");
  const [city, setCity] = useState<Omit<CityData, "id"> | null>(null);
  const [error, setError] = useState<Error | null>(null);

  // URL State and Manipulations
  const urlPosition = useUrlPosition();
  const navigate = useNavigate();

  // Global State
  const state = useCities();
  const dispatch = useCitiesDispatch();

  // Derived Remote State (for readability)
  const isLoading = status === "pending";
  const isFailedGeocoding = status === "failed";

  // Derived Global State (for readability)
  const isPosting = state.status === "pending";
  const isFailed = state.status === "failed"; // Posting City to Server is failed

  // Fetching City Data from Big Data Cloud API
  useEffect(() => {
    if (!urlPosition) return;

    const { lat, lng } = urlPosition;

    async function fetchCity() {
      try {
        setStatus("pending");

        const data = await getRawCityData(lat, lng);

        if (!data.countryCode) {
          throw new Error(
            "That doesn't seem to be a city. Click somewhere else 😉"
          );
        }

        const cityToSet: Omit<CityData, "id"> = {
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          name: data.city || data.locality || "",
          country: data.countryName ?? "",
          emoji: convertToEmoji(data.countryCode),
          date: new Date().toISOString(),
          notes: "",
          position: {
            lat: data.latitude,
            lng: data.longitude,
          },
        };

        setCity(cityToSet);
        setStatus("success");
      } catch (err) {
        setStatus("failed");
        if (err instanceof Error) {
          setError(err);
        } else {
          setError(new Error(DEFAULT_ERR_MSG));
        }
      }
    }

    void fetchCity();
  }, [urlPosition]);

  // Posting a new City to the Server
  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!city?.name || !city.date) return;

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

    async function postNewCity(city: Omit<CityData, "id">) {
      try {
        dispatch({ type: "city/posting_started" });
        await postCity(city);
        dispatch({ type: "city/posted" });
        await fetchCitites(); // After adding smthg to Remote State we need to fetch updated data again
        void navigate("/app/cities");
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "city/posting_failed", payload: err });
        } else {
          dispatch({
            type: "city/posting_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    void postNewCity(city);
  }

  if (isLoading) {
    return <Spinner />;
  }

  if (!urlPosition) {
    return <Message message="Start by clicking somewhere on the map" />;
  }

  if (isFailedGeocoding || !city || isFailed) {
    return (
      <Message
        // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
        message={error?.message || state.error?.message || DEFAULT_ERR_MSG}
      />
    );
  }

  return (
    <form
      className={isPosting ? `${styles.form} ${styles.posting}` : styles.form}
      onSubmit={handleFormSubmit}
    >
      <div className={styles.row}>
        <Label htmlFor="cityName">City name</Label>
        <Input
          type="text"
          id="cityName"
          name="cityName"
          onChange={(e) => {
            setCity({ ...city, name: e.target.value });
          }}
          value={city.name}
        />
        <span className={styles.flag}>{city.emoji}</span>
      </div>

      <div className={styles.row}>
        <Label htmlFor="date">When did you go to {city.name}?</Label>

        <DatePicker
          className={styles.datepicker}
          id="date"
          dateFormat="dd/MM/yyyy"
          selected={new Date(city.date)}
          onChange={(date) => {
            if (date) {
              setCity({ ...city, date: date.toISOString() });
            }
          }}
        />
      </div>

      <div className={styles.row}>
        <Label htmlFor="notes">Notes about your trip to {city.name}</Label>
        <Textarea
          id="notes"
          name="notes"
          onChange={(e) => {
            setCity({ ...city, notes: e.target.value });
          }}
          value={city.notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button type="submit" variant="primary">
          Add
        </Button>
        <Button
          type="button"
          variant="back"
          onClick={() => void navigate("/app/cities")}
        >
          &larr; Back
        </Button>
      </div>
    </form>
  );
}
