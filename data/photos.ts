import manifest from "@/data/image-manifest.json";
import type { BakeryImage } from "@/types/content";

const byId = new Map(manifest.map((item) => [item.id, item]));

export function photo(id: string, alt: string): BakeryImage {
  const item = byId.get(id);
  if (!item) throw new Error(`No existe la fotografía ${id}`);
  return { src: item.src, width: item.width, height: item.height, alt };
}
