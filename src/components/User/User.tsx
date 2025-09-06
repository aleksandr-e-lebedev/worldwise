import { useNavigate } from "react-router";

import { useUser, useUserDispatch } from "@/contexts/UserContext";
import { signout } from "@/api/auth";
import { DEFAULT_ERR_MSG } from "@/config";

import styles from "./User.module.css";

export default function User() {
  /* Global State */
  const state = useUser();
  const dispatch = useUserDispatch();
  const navigate = useNavigate();

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const user = state.user!;

  function handleLogoutButtonClick() {
    async function signoutUser() {
      try {
        dispatch({ type: "user/signout_started" });
        await signout();
        dispatch({ type: "user/signout_finished" });
        void navigate("/", { replace: true });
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
    <div className={styles.user}>
      <img className={styles.image} src={user.avatar} alt={user.name} />
      <span>Welcome, {user.name}</span>
      <button
        className={styles.button}
        type="button"
        onClick={handleLogoutButtonClick}
      >
        Logout
      </button>
    </div>
  );
}
