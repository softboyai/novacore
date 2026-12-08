import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "images");
const archivedImages = path.join(root, "archive", "images");
const output = path.join(root, "public", "images");
const logoSource = path.join(root, "archive", "images", "novacore.png");
await mkdir(output, { recursive: true });

const images = [
  { input: "jmv.jpg", name: "founder.webp", width: 600, height: 840, quality: 78 },
  { input: "jmv.jpg", name: "founder-360.webp", width: 360, height: 504, quality: 78 },
];

for (const image of images) {
  const result = await sharp(path.join(source, image.input))
    .rotate()
    .resize(image.width, image.height, { fit: "cover", withoutEnlargement: true })
    .webp({ quality: image.quality, effort: 6 })
    .toFile(path.join(output, image.name));
  if (result.size > 120 * 1024) {
    throw new Error(`${image.name} exceeds the 120 KB image budget (${result.size} bytes).`);
  }
}

const academyPhotos = [
  { input: "ismart1.jpg", name: "academy-ismart-pro-class", widths: [480, 800] },
  { input: "ismart2.jpg", name: "academy-ismart-session-1", widths: [600, 900] },
  { input: "ismart4.jpg", name: "academy-ismart-session-2", widths: [600, 900] },
];

for (const photo of academyPhotos) {
  for (const width of photo.widths) {
    const name = `${photo.name}-${width}.webp`;
    const result = await sharp(path.join(archivedImages, photo.input))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(path.join(output, name));
    if (result.size > 120 * 1024) {
      throw new Error(`${name} exceeds the 120 KB image budget (${result.size} bytes).`);
    }
    console.log(`${name}: ${result.width}x${result.height}, ${result.size} bytes`);
  }
}

async function cleanLogoBackground(extract) {
  let pipeline = sharp(logoSource);
  if (extract) pipeline = pipeline.extract(extract);
  const { data, info } = await pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let index = 0; index < data.length; index += 4) {
    const red = data[index];
    const green = data[index + 1];
    const blue = data[index + 2];
    const lightest = Math.max(red, green, blue);
    const darkest = Math.min(red, green, blue);
    if (darkest > 225 && lightest - darkest < 28) {
      data[index] = 255;
      data[index + 1] = 255;
      data[index + 2] = 255;
    }
    data[index + 3] = 255;
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

const logo = await cleanLogoBackground();
await sharp(logo)
  .resize(800, 800, { fit: "inside", withoutEnlargement: true })
  .webp({ quality: 90, effort: 6 })
  .toFile(path.join(output, "novacore-logo.webp"));

const mark = await cleanLogoBackground({ left: 260, top: 100, width: 520, height: 570 });
await sharp(mark)
  .resize(320, 350, { fit: "fill" })
  .webp({ quality: 92, effort: 6 })
  .toFile(path.join(output, "novacore-mark.webp"));

for (const size of [180, 192, 512]) {
  await sharp(mark)
    .resize(size, size, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png({ palette: true, quality: 95, effort: 10 })
    .toFile(path.join(output, `app-icon-${size}.png`));
}
await sharp(mark)
  .resize(180, 180, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .png({ palette: true, quality: 95, effort: 10 })
  .toFile(path.join(output, "apple-touch-icon.png"));

const logoData = await readFile(path.join(output, "novacore-logo.webp"));
const logoUri = `data:image/webp;base64,${logoData.toString("base64")}`;
const socialSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#00265A"/><rect x="310" y="25" width="580" height="580" rx="14" fill="#fff"/><image href="${logoUri}" x="320" y="35" width="560" height="560" preserveAspectRatio="xMidYMid meet"/></svg>`;
await sharp(Buffer.from(socialSvg)).png().toFile(path.join(output, "social-preview.png"));

for (const file of ["founder.webp", "founder-360.webp", "novacore-logo.webp", "novacore-mark.webp", "apple-touch-icon.png", "app-icon-192.png", "app-icon-512.png", "social-preview.png"]) {
  const metadata = await sharp(path.join(output, file)).metadata();
  const details = await stat(path.join(output, file));
  console.log(`${file}: ${metadata.width}x${metadata.height}, ${details.size} bytes`);
}
