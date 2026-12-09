import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const images = JSON.parse(await readFile(path.join(root, "data", "image-manifest.json"), "utf8"));
const output = path.join(root, ".asset-review");
await mkdir(output, { recursive: true });
const width = 280;
const height = 260;
const cols = 5;
const rows = 3;

for (let page = 0; page < 3; page++) {
  const batch = images.slice(page * cols * rows, (page + 1) * cols * rows);
  const layers = [];
  for (let index = 0; index < batch.length; index++) {
    const item = batch[index];
    const x = (index % cols) * width;
    const y = Math.floor(index / cols) * height;
    const thumb = await sharp(path.join(root, "public", item.src.slice(1))).resize({ width: 266, height: 205, fit: "contain", background: "#f3f0df" }).png().toBuffer();
    layers.push({ input: thumb, left: x + 7, top: y + 7 });
    const caption = item.originalName.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    const label = Buffer.from(`<svg width="266" height="40"><text x="2" y="16" font-size="14" font-family="Arial" fill="#411f0e">${caption}</text></svg>`);
    layers.push({ input: label, left: x + 7, top: y + 215 });
  }
  const target = path.join(output, `sheet-${page + 1}.jpg`);
  await sharp({ create: { width: cols * width, height: rows * height, channels: 3, background: "#f3f0df" } }).composite(layers).jpeg({ quality: 86 }).toFile(target);
  console.log(target);
}
