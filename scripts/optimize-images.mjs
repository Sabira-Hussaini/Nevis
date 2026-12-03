
import sharp from "sharp";
import { stat } from "node:fs/promises";

const images = [
  {
    input: "public/images/hero.png",
    output: "public/images/hero.webp",
    width: 1200,
  },
  {
    input: "public/images/writing-space.png",
    output: "public/images/writing-space.webp",
    width: 1000,
  },
];

async function optimizeImages() {
  for (const image of images) {
    const original = await stat(image.input);

    await sharp(image.input)
      .rotate()
      .resize({
        width: image.width,
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
        effort: 6,
      })
      .toFile(image.output);

    const optimized = await stat(image.output);

    const reduction =
      (1 - optimized.size / original.size) * 100;

    console.log(`
${image.output}
Original: ${(original.size / 1024).toFixed(2)} KB
Optimized: ${(optimized.size / 1024).toFixed(2)} KB
Reduction: ${reduction.toFixed(1)}%
    `);
  }
}

optimizeImages().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
