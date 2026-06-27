"use client";

import styles from "./TabToggle.module.css";

export default function TabToggle({ name, options, value, onChange }) {
  return (
    <div
      className={`${styles.container} ${value === options[1]?.value ? styles.activeSecond : ""}`}
      role="tablist"
      aria-label={name}
    >
      {options.map((option) => (
        <button
          key={option.value}
          className={`${styles.tab} ${value === option.value ? styles.active : ""}`}
          onClick={() => onChange(option.value)}
          role="tab"
          aria-selected={value === option.value}
          aria-label={option.label}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}