import GeneratePage from "@/components/GeneratePage/GeneratePage";
import { PORTRAIT_IMAGES, SAMPLE_PROMPT } from "@/lib/constants";

function buildInitialResults() {
  return {
    prompt: SAMPLE_PROMPT,
    type: "image",
    model: "Flux Pro",
    items: PORTRAIT_IMAGES.slice(0, 8).map((url, i) => ({
      id: `image-initial-${i}`,
      type: "image",
      url,
      alt: "AI generated portrait of a redheaded woman",
    })),
  };
}

export default function Home() {
  return <GeneratePage initialResults={buildInitialResults()} />;
}
