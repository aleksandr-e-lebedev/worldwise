import PageNav from "@/components/PageNav";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <main className={styles.pricing}>
      <PageNav />

      <section className={styles.content}>
        <div>
          <h2 className={styles.title}>
            Simple pricing.
            <br />
            Just $9/month.
          </h2>

          <p className={styles.subtitle}>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae vel
            labore mollitia iusto. Recusandae quos provident, laboriosam fugit
            voluptatem iste.
          </p>
        </div>

        <img
          src="img-2.jpg"
          alt="overview of a large city with skyscrapers"
          className={styles.image}
        />
      </section>
    </main>
  );
}
