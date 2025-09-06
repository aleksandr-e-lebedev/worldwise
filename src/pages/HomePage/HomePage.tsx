import { Link } from "react-router";

import PageNav from "@/components/PageNav";
import { useUser } from "@/contexts/UserContext";

import styles from "./HomePage.module.css";

export default function HomePage() {
  /* Global State */
  const { user } = useUser();

  return (
    <main className={styles.homepage}>
      <PageNav />

      <section className={styles.intro}>
        <h1 className={styles.title}>
          You travel the world.
          <br />
          WorldWise keeps track of your adventures.
        </h1>

        <h2 className={styles.subtitle}>
          A world map that tracks your footsteps into every city you can think
          of. Never forget your wonderful experiences, and show your friends how
          you have wandered the world.
        </h2>

        <Link to={!user ? "/login" : "/app/cities"} className={styles.ctaLink}>
          Start tracking now
        </Link>
      </section>
    </main>
  );
}
