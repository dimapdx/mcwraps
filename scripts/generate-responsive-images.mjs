import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imageRoot = path.resolve("public/images");
const widths = [480, 640, 768, 960, 1080, 1280, 1448, 1672];

async function pngFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const filePath = path.join(directory, entry.name);
    return entry.isDirectory()
      ? pngFiles(filePath)
      : entry.isFile() && entry.name.endsWith(".png")
        ? [filePath]
        : [];
  }));
  return nested.flat();
}

for (const input of await pngFiles(imageRoot)) {
  const { width: sourceWidth } = await sharp(input).metadata();
  const outputWidths = widths.filter((width) => width <= sourceWidth);

  await Promise.all(outputWidths.map((width) =>
    sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(input.replace(/\.png$/, `-${width}.webp`))
  ));
}
