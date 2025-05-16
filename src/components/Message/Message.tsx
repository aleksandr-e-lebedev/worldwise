import styles from "./Message.module.css";

export interface MessageProps {
  message: string;
}

export default function Message({ message }: MessageProps) {
  return (
    <p className={styles.message}>
      <span role="img">👋</span> {message}
    </p>
  );
}
