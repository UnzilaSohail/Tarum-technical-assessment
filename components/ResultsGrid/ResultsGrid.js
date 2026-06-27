"use client";

import Image from "next/image";
import styles from "./ResultsGrid.module.css";

function ChatBot({ prompt, model }) {
  return (
    <article className={styles.chatContainer}>
      <div className={styles.chatBody}>
        <div className={styles.chatBubble}>
          <p className={styles.chatText}>{prompt}</p>
        </div>
        <div className={styles.chatResponse}>
          <p className={styles.chatResponseText}>
            Your idea is set. Ready to generate the visuals.
          </p>
        </div>
      </div>
      <div className={styles.modelWrapper}>
        <span className={styles.modelBadge}>{model || "Model"}</span>
      </div>
    </article>
  );
}

function ImageCard({ item }) {
  return (
    <article className={styles.imageCard}>
      <Image
        src={item.url}
        alt={item.alt || "Generated portrait"}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className={styles.image}
      />
    </article>
  );
}

function VideoCard({ item }) {
  return (
    <article className={styles.videoCard}>
      <video
        src={item.url}
        controls
        className={styles.video}
        poster={item.poster}
        aria-label={item.alt || "Generated video"}
      />
    </article>
  );
}

export default function ResultsGrid({ results, loading }) {
  const items = results?.items || [];
  const prompt = results?.prompt || "";
  const type = results?.type || "image";

  const mediaItems = items.filter((item) => item.type !== "prompt");

  if (loading && items.length === 0) {
    return (
      <div className={styles.resultsArea} aria-busy="true" aria-label="Loading results">
        <article className={styles.chatContainer}>
          <div className={styles.skeletonChat} />
        </article>
        <div className={styles.mediaGrid}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.resultsArea} aria-busy={loading} aria-live="polite">
      <ChatBot prompt={prompt} model={results?.model} />
      <div className={styles.mediaGrid}>
        {mediaItems.map((item, index) => {
          if (item.type === "video" || type === "video") {
            return <VideoCard key={item.id || index} item={item} />;
          }
          return <ImageCard key={item.id || index} item={item} />;
        })}
      </div>
    </div>
  );
}
