import styles from "./Label.module.css";

export type LabelProps = React.DetailedHTMLProps<
  React.LabelHTMLAttributes<HTMLLabelElement>,
  HTMLLabelElement
>;

export default function Label(props: LabelProps) {
  const { children, className, ...restProps } = props;

  return (
    <label
      className={className ? `${styles.label} ${className}` : styles.label}
      {...restProps}
    >
      {children}
    </label>
  );
}
