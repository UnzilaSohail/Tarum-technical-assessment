"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import TabToggle from "@/components/ui/TabToggle";
import Dropdown from "@/components/ui/Dropdown";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import {
  IMAGE_COUNT_OPTIONS,
  ASPECT_RATIO_OPTIONS,
  MODEL_OPTIONS,
} from "@/lib/constants";
import styles from "./ControlPanel.module.css";

const TAB_OPTIONS = [
  { label: "Image", value: "image" },
  { label: "Video", value: "video" },
];

export default function ControlPanel({ onGenerate, isGenerating }) {
  const [contentType, setContentType] = useState("image");
  const [prompt, setPrompt] = useState("");
  const [imageCount, setImageCount] = useState("4");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [model, setModel] = useState(MODEL_OPTIONS[0]);
  const [advanceOpen, setAdvanceOpen] = useState(false);
  const [stylesOpen, setStylesOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate({
      prompt: prompt.trim(),
      type: contentType,
      count: parseInt(imageCount, 10),
      aspectRatio,
      model,
    });
  };

  return (
    <aside className={styles.panel} aria-label="Generation controls">
      <form className={styles.form} onSubmit={handleSubmit}>
        <TabToggle
          name="Content type"
          options={TAB_OPTIONS}
          value={contentType}
          onChange={setContentType}
        />

        <div className={styles.promptWrap}>
          <label htmlFor="prompt" className={styles.srOnly}>
            Describe your imagination
          </label>
          <textarea
            id="prompt"
            className={styles.prompt}
            placeholder="Describe you imaginations to be converted to piece of art ..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={6}
          />
          <div className={styles.generateWrap}>
            <Button
              type="submit"
              variant="primary"
              icon={Sparkles}
              disabled={isGenerating || !prompt.trim()}
              className={styles.generateBtn}
            >
              {isGenerating ? "Generating..." : "Generate"}
            </Button>
          </div>
        </div>

        <div className={styles.settings}>
          <Dropdown
            id="image-count"
            label="Number of images"
            value={imageCount}
            options={IMAGE_COUNT_OPTIONS.map((n) => ({
              value: n,
              label: `# ${n === "1" ? "Image" : "Images"}`,
            }))}
            onChange={setImageCount}
          />
          <Dropdown
            id="aspect-ratio"
            label="Aspect ratio"
            value={aspectRatio}
            options={ASPECT_RATIO_OPTIONS}
            onChange={setAspectRatio}
          />
          <Dropdown
            id="model"
            label="Model"
            value={model}
            options={MODEL_OPTIONS.map((m) => ({
              value: m,
              label: `Model: ${m}`,
            }))}
            onChange={setModel}
          />
        </div>

        <div className={styles.accordions}>
          <Accordion
            title="Advance"
            isOpen={advanceOpen}
            onToggle={() => setAdvanceOpen((prev) => !prev)}
          >
            <div className={styles.accordionFields}>
              <label className={styles.fieldLabel}>
                Steps
                <input type="range" min="10" max="50" defaultValue="30" className={styles.range} />
              </label>
              <label className={styles.fieldLabel}>
                Guidance Scale
                <input type="range" min="1" max="20" defaultValue="7" className={styles.range} />
              </label>
            </div>
          </Accordion>
          <Accordion
            title="Styles"
            isOpen={stylesOpen}
            onToggle={() => setStylesOpen((prev) => !prev)}
          >
            <div className={styles.styleGrid}>
              {["Realistic", "Anime", "Oil Paint", "Cinematic"].map((style) => (
                <button key={style} type="button" className={styles.styleChip}>
                  {style}
                </button>
              ))}
            </div>
          </Accordion>
        </div>
      </form>
    </aside>
  );
}
