"use client";

import { useCallback, useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import HistoryBar from "@/components/HistoryBar/HistoryBar";
import ControlPanel from "@/components/ControlPanel/ControlPanel";
import ResultsGrid from "@/components/ResultsGrid/ResultsGrid";
import styles from "./GeneratePage.module.css";

export default function GeneratePage({ initialResults }) {
  const [results, setResults] = useState(initialResults);
  const [loading, setLoading] = useState(false);

  const fetchResults = useCallback(async (params) => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      setResults(data);
    } catch {
      /* preserve previous results */
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGenerate = (params) => {
    fetchResults(params);
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <HistoryBar />
      <main className={styles.main}>
        <div className={styles.layout}>
          <div className={styles.promptSection}>
            <ControlPanel onGenerate={handleGenerate} isGenerating={loading} />
          </div>
          <ResultsGrid results={results} loading={loading} />
        </div>
      </main>
    </div>
  );
}