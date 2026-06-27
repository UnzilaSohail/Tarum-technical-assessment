"use client";

import { ChevronDown } from "lucide-react";
import styles from "./Accordion.module.css";

export default function Accordion({ title, isOpen, onToggle, children }) {
  const panelId = `accordion-${title.toLowerCase().replace(/\s/g, "-")}`;

  return (
    <div className={styles.accordion}>
      <button
        type="button"
        className={styles.trigger}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span>{title}</span>
        <ChevronDown
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}
        role="region"
        aria-hidden={!isOpen}
      >
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
