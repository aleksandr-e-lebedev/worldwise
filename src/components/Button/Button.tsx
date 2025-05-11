import styles from "./Button.module.css";

type BuiltInButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export interface ButtonProps extends BuiltInButtonProps {
  variant: "primary" | "back" | "position";
}

export default function Button(props: ButtonProps) {
  const { children, className, variant, ...restProps } = props;

  return (
    <button
      className={
        className
          ? `${styles.button} ${styles[variant]} ${className}`
          : `${styles.button} ${styles[variant]}`
      }
      {...restProps}
    >
      {children}
    </button>
  );
}
