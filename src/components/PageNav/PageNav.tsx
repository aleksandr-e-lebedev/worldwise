import { NavLink } from "react-router";

import Logo from "@/components/Logo";
import Button from "@/components/Button";

import styles from "./PageNav.module.css";

export default function PageNav() {
  const user: Record<string, unknown> | null = null;

  function handleLogoutButtonClick() {
    return;
  }

  return (
    <nav className={styles.nav}>
      <Logo />

      <ul className={styles.list}>
        <li>
          <NavLink to="/pricing" className={styles.navLink}>
            Pricing
          </NavLink>
        </li>
        <li>
          <NavLink to="/product" className={styles.navLink}>
            Product
          </NavLink>
        </li>
        <li>
          {!user ? (
            <NavLink
              to="/login"
              className={`${styles.navLink} ${styles.ctaLink}`}
            >
              Login
            </NavLink>
          ) : (
            <Button
              type="button"
              variant="primary"
              onClick={handleLogoutButtonClick}
            >
              Logout
            </Button>
          )}
        </li>
      </ul>
    </nav>
  );
}
