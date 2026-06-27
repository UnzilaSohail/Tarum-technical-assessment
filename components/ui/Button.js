import styles from "./Button.module.css";

export default function Button({
  children,
  variant = "primary",
  className = "",
  icon: Icon,
  ...props
}) {
  const variantClass =
    variant === "primary"
      ? styles.primary
      : variant === "ghost"
        ? styles.ghost
        : styles.outline;

  return (
    <button
      className={`${styles.button} ${variantClass} ${className}`}
      {...props}
    >
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      {children}
    </button>
  );
}
