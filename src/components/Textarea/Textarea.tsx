import styles from "./Textarea.module.css";

export type TextareaProps = React.DetailedHTMLProps<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

export default function Textarea({ className, ...restProps }: TextareaProps) {
  return (
    <textarea
      className={
        className ? `${styles.textarea} ${className}` : styles.textarea
      }
      {...restProps}
    />
  );
}
