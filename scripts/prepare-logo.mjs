import path from "node:path";
import sharp from "sharp";

// El JPG original tiene un fondo chocolate uniforme. Solo se elimina ese fondo;
// el dibujo y sus proporciones permanecen intactos.
const source = path.join(process.cwd(), "public", "images", "bakery", "Nueva carpeta", "logo.jpg");
const destination = path.join(process.cwd(), "public", "images", "bakery", "logo-original.png");
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const background = [51, 34, 18];

for (let index = 0; index < data.length; index += 4) {
  const difference = Math.max(
    Math.abs(data[index] - background[0]),
    Math.abs(data[index + 1] - background[1]),
    Math.abs(data[index + 2] - background[2]),
  );
  data[index + 3] = difference <= 12 ? 0 : difference >= 38 ? 255 : Math.round(((difference - 12) / 26) * 255);
}

await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .extract({ left: 66, top: 150, width: 885, height: 600 })
  .png()
  .toFile(destination);

console.log("Logotipo original preparado con fondo transparente.");
