import { NavLink, Outlet } from "react-router";

import Logo from "../Logo";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <Logo />

      <nav className={styles.nav}>
        <ul className={styles.list}>
          <li>
            <NavLink className={styles.navLink} to="cities">
              Cities
            </NavLink>
          </li>
          <li>
            <NavLink className={styles.navLink} to="countries">
              Countries
            </NavLink>
          </li>
        </ul>
      </nav>

      <Outlet />

      <footer className={styles.footer}>
        <p className={styles.copyright}>
          &copy; Copyright {new Date().getFullYear()} by WorldWise Inc.
        </p>
      </footer>
    </div>
  );
}
