import { useNavigate } from "react-router";
import DatePicker from "react-datepicker";

import Label from "@/components/Label";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";
import Button from "@/components/Button";

import { type CityData } from "@/types";

import "react-datepicker/dist/react-datepicker.css";
import styles from "./Form.module.css";

const TEMP_CITY: CityData = {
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

export default function Form() {
  const navigate = useNavigate();

  const city: CityData | null = TEMP_CITY;
  const isPosting = false;

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    return;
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
            return;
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
            return;
          }}
        />
      </div>

      <div className={styles.row}>
        <Label htmlFor="notes">Notes about your trip to {city.name}</Label>
        <Textarea
          id="notes"
          name="notes"
          onChange={(e) => {
            return;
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
