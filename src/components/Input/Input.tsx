import styles from "./Input.module.css";

export type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

export default function Input({ className, ...restProps }: InputProps) {
  return (
    <input
      className={className ? `${styles.input} ${className}` : styles.input}
      {...restProps}
    />
  );
}
