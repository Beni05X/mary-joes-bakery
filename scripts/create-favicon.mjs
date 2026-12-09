import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.join(process.cwd(), "public", "images", "bakery", "logo-original.png");
const sizes = [16, 32, 48, 64];
const images = [];

for (const size of sizes) {
  const png = await sharp(source).resize(size, size, { fit: "contain", background: "#411f0e" }).ensureAlpha().png().toBuffer();
  images.push({ size, png });
}

const header = Buffer.alloc(6 + images.length * 16);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach(({ size, png }, index) => {
  const start = 6 + index * 16;
  header.writeUInt8(size, start);
  header.writeUInt8(size, start + 1);
  header.writeUInt8(0, start + 2);
  header.writeUInt8(0, start + 3);
  header.writeUInt16LE(1, start + 4);
  header.writeUInt16LE(32, start + 6);
  header.writeUInt32LE(png.length, start + 8);
  header.writeUInt32LE(offset, start + 12);
  offset += png.length;
});

await writeFile(path.join(process.cwd(), "app", "favicon.ico"), Buffer.concat([header, ...images.map(image => image.png)]));
console.log("Favicon generado desde el logotipo original.");
