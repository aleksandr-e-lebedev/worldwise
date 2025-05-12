import PageNav from "@/components/PageNav";
import Label from "@/components/Label";
import Input from "@/components/Input";
import Button from "@/components/Button";
import styles from "./Login.module.css";

export default function Login() {
  // PRE-FILL FOR DEV PURPOSES
  const email = "jack@example.com";
  const password = "qwerty";

  const isSubmitting = false;
  const error: Error | null = null;

  function handleEmailInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    return;
  }

  function handlePasswordInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    return;
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    return;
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
