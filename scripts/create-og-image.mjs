import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const photo = path.join(root, "public", "images", "bakery", "optimized", "chocolate-berries.webp");
const image = await sharp(photo).resize({ width: 590, height: 630, fit: "contain", background: "#2d100d" }).png().toBuffer();
const text = Buffer.from(`<svg width="610" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="610" height="630" fill="#61130E"/><path d="M68 170h88" stroke="#B79A65" stroke-width="2"/><text x="68" y="276" font-family="Georgia, serif" font-size="76" fill="#F3F0DF">Mary Joe's</text><text x="68" y="364" font-family="Georgia, serif" font-size="76" fill="#F3F0DF">Bakery</text><text x="72" y="430" font-family="Arial, sans-serif" font-size="21" letter-spacing="6" fill="#FFE4B8">REPOSTERÍA ARTESANAL</text></svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#61130E" } }).composite([{ input: text, left: 0, top: 0 }, { input: image, left: 610, top: 0 }]).png().toFile(path.join(root, "app", "opengraph-image.png"));
console.log("Imagen Open Graph generada con fotografía original.");
