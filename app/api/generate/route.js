import {
  PORTRAIT_IMAGES,
  SAMPLE_PROMPT,
  SAMPLE_VIDEO,
  HISTORY_IMAGES,
} from "@/lib/constants";

export async function GET() {
  const items = HISTORY_IMAGES.map((url, index) => ({
    id: `history-${index + 1}`,
    thumbnail: url,
  }));

  return Response.json({ items });
}

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = { initial: true };
  }

  const {
    prompt = SAMPLE_PROMPT,
    type = "image",
    count = 8,
    model = "Flux Pro",
    initial,
  } = body;

  const itemCount = initial ? 8 : Math.min(Math.max(count, 1), 8);

  if (type === "video") {
    const items = Array.from({ length: Math.min(itemCount, 4) }, (_, i) => ({
      id: `video-${Date.now()}-${i}`,
      type: "video",
      url: SAMPLE_VIDEO,
      poster: PORTRAIT_IMAGES[i % PORTRAIT_IMAGES.length],
      alt: "Generated AI video preview",
    }));

    return Response.json({
      prompt: prompt || SAMPLE_PROMPT,
      type: "video",
      model,
      items,
    });
  }

  const items = PORTRAIT_IMAGES.slice(0, itemCount).map((url, i) => ({
    id: `image-${Date.now()}-${i}`,
    type: "image",
    url,
    alt: "AI generated portrait of a redheaded woman",
  }));

  return Response.json({
    prompt: prompt || SAMPLE_PROMPT,
    type: "image",
    model,
    items,
  });
}
