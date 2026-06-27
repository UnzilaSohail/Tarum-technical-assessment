"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./HistoryBar.module.css";

export default function HistoryBar() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => setItems(data.items))
      .catch(() => setItems([]));
  }, []);

  return (
    <section className={styles.section} aria-label="Generation history">
      <div className={styles.inner}>
        <div className={styles.labelBlock}>
          <h2 className={styles.title}>History</h2>
          <a href="#" className={styles.viewAll}>
            View All
          </a>
        </div>
        <div className={styles.scrollArea}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.thumbBtn}
                  aria-label={`View generation ${item.id}`}
                >
                  <Image
                    src={item.thumbnail}
                    alt=""
                    fill
                    className={styles.thumb}
                    sizes="(max-width: 768px) 80px, 100px"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}