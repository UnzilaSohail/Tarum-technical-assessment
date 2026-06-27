import { HISTORY_IMAGES } from "@/lib/constants";

export async function GET() {
  const items = HISTORY_IMAGES.map((url, index) => ({
    id: `history-${index + 1}`,
    thumbnail: url,
  }));

  return Response.json({ items });
}
