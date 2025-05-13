import styles from "./User.module.css";

interface User {
  name: string;
  email: string;
  password: string;
  avatar: string;
}

const FAKE_USER: User = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

export default function User() {
  const user: User = FAKE_USER;

  function handleLogoutButtonClick() {
    return;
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
