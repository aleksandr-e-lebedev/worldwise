import { useState } from "react";
import { useNavigate } from "react-router";

import PageNav from "@/components/PageNav";
import Label from "@/components/Label";
import Input from "@/components/Input";
import Button from "@/components/Button";

import { useUser, useUserDispatch } from "@/contexts/UserContext";
import { signin } from "@/api/auth";
import { DEFAULT_ERR_MSG } from "@/config";

import styles from "./Login.module.css";

export default function Login() {
  /* Global State */
  const { status, error } = useUser();
  const dispatch = useUserDispatch();
  const navigate = useNavigate();

  const isSubmitting = status === "pending";

  /* Local State (PRE-FILL FOR DEV PURPOSES) */
  const [email, setEmail] = useState("jack@example.com");
  const [password, setPassword] = useState("qwerty");

  function handleEmailInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }

  function handlePasswordInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    async function signinUser() {
      try {
        dispatch({ type: "user/signin_started" });
        const user = await signin(email, password);
        dispatch({ type: "user/signin_finished", payload: user });
        void navigate("/app/cities", { replace: true });
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "user/signin_failed", payload: err });
        } else {
          dispatch({
            type: "user/signin_failed",
            payload: new Error(DEFAULT_ERR_MSG),
          });
        }
      }
    }

    if (email && password) {
      void signinUser();
    }
  }

  return (
    <main className={styles.login}>
      <PageNav />

      <form
        className={
          isSubmitting ? `${styles.form} ${styles.submitting}` : styles.form
        }
        onSubmit={handleFormSubmit}
      >
        <div className={styles.row}>
          <Label htmlFor="email">Email address</Label>
          <Input
            type="email"
            id="email"
            disabled={isSubmitting}
            value={email}
            onChange={handleEmailInputChange}
          />
        </div>

        <div className={styles.row}>
          <Label htmlFor="password">Password</Label>
          <Input
            type="password"
            id="password"
            disabled={isSubmitting}
            value={password}
            onChange={handlePasswordInputChange}
          />
        </div>

        <div className={styles.actions}>
          <Button
            className={styles.button}
            type="submit"
            variant="primary"
            disabled={isSubmitting}
          >
            Login
          </Button>

          {error && <p className={styles.message}>{error.message}</p>}
        </div>
      </form>
    </main>
  );
}
