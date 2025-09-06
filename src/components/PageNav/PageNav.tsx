import { NavLink } from "react-router";

import Logo from "@/components/Logo";
import Button from "@/components/Button";

import { useUser, useUserDispatch } from "@/contexts/UserContext";
import { DEFAULT_ERR_MSG } from "@/config";
import { signout } from "@/api/auth";

import styles from "./PageNav.module.css";

export default function PageNav() {
  /* Global State */
  const { user } = useUser();
  const dispatch = useUserDispatch();

  function handleLogoutButtonClick() {
    async function signoutUser() {
      try {
        dispatch({ type: "user/signout_started" });
        await signout();
        dispatch({ type: "user/signout_finished" });
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "user/signout_failed", payload: err });
        } else {
          dispatch({
            type: "user/signout_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    void signoutUser();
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
