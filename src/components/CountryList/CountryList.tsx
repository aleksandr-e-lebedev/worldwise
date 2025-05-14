import type { CityData } from "@/types";
import { tempCities } from "@/data/tempCities";
import styles from "./CountryList.module.css";

interface CountryItemProps {
  name: string;
  emoji: string;
}

function CountryItem({ name, emoji }: CountryItemProps) {
  return (
    <li className={styles.countryItem}>
      <span>{emoji}</span>
      <span>{name}</span>
    </li>
  );
}

interface Country {
  name: string;
  emoji: string;
  id: string;
}

type CountriesMapType = Record<string, Country>;

export default function CountryList() {
  const cities: CityData[] = tempCities;

  const countriesMap = cities.reduce<CountriesMapType>((acc, city) => {
    const { country, emoji, id } = city;

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (!acc[country]) {
      acc[country] = { name: country, emoji, id };
    }

    return acc;
  }, {});

  const countries = Object.values(countriesMap);

  return (
    <ul className={styles.countryList}>
      {countries.map(({ id, name, emoji }) => (
        <CountryItem key={id} name={name} emoji={emoji} />
      ))}
    </ul>
  );
}
