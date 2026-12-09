import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = path.join(root, "public", "images", "bakery", "Nueva carpeta");
const target = path.join(root, "public", "images", "bakery", "optimized");
const manifestPath = path.join(root, "data", "image-manifest.json");
const files = (await readdir(source)).filter((name) => /\.(jpe?g|png)$/i.test(name)).sort((a, b) => a.localeCompare(b, "es"));

if (files.length !== 45) throw new Error(`Se esperaban 45 fotografías originales; se encontraron ${files.length}.`);
await mkdir(target, { recursive: true });

function slugify(name) {
  return name.replace(/\.[^.]+$/, "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const names = new Set();
const manifest = [];
for (const originalName of files) {
  const slug = slugify(originalName);
  if (names.has(slug)) throw new Error(`Nombre normalizado duplicado: ${slug}`);
  names.add(slug);
  const input = path.join(source, originalName);
  const original = await sharp(input).metadata();
  const outputName = `${slug}.webp`;
  const output = path.join(target, outputName);
  const result = await sharp(input)
    .rotate()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(output);
  manifest.push({ id: slug, originalName, src: `/images/bakery/optimized/${outputName}`, width: result.width, height: result.height, originalWidth: original.autoOrient?.width ?? original.width, originalHeight: original.autoOrient?.height ?? original.height, bytes: result.size });
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`Preparadas ${manifest.length} fotografías WebP; manifiesto: ${manifestPath}`);
console.log(`Total optimizado: ${(manifest.reduce((sum, item) => sum + item.bytes, 0) / 1024 / 1024).toFixed(1)} MiB`);
