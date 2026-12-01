import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const project = path.resolve(import.meta.dirname, "..");
const source = path.join(project, "source-assets", "originals");
const output = path.join(project, "dist", "assets", "images");

const images = [
  { input: "chocolate-curtain-background.png", output: "chocolate-curtain-background.webp", width: 768, quality: 82 },
  { input: "events-background.png", output: "events-background.webp", width: 941, quality: 82 },
  { input: "ivory-lace-panel.png", output: "ivory-lace-panel.webp", width: 1024, quality: 88 },
  { input: "location-palace.png", output: "location-palace.webp", width: 1200, quality: 88 },
  { input: "seam-fabric.png", output: "seam-fabric.webp", width: 1440, quality: 88 }
];

await fs.mkdir(output, { recursive: true });

for (const image of images) {
  const input = path.join(source, image.input);
  const destination = path.join(output, image.output);
  await sharp(input)
    .rotate()
    .resize({ width: image.width, withoutEnlargement: true })
    .webp({ quality: image.quality, alphaQuality: 95, effort: 6, smartSubsample: true })
    .toFile(destination);

  const [before, after] = await Promise.all([fs.stat(input), fs.stat(destination)]);
  const saving = Math.round((1 - after.size / before.size) * 100);
  console.log(`${image.input} -> ${image.output}: ${saving}% smaller`);
}
