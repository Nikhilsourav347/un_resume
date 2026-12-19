import fs from "node:fs/promises";
import { createCanvas, DOMMatrix, ImageData, Path2D } from "@napi-rs/canvas";
globalThis.DOMMatrix = DOMMatrix;
globalThis.ImageData = ImageData;
globalThis.Path2D = Path2D;
const { getDocument } = await import("pdfjs-dist/legacy/build/pdf.mjs");
const data = new Uint8Array(
  await fs.readFile("test-results/beyond-the-resume-magazine.pdf"),
);
const task = getDocument({ data, useSystemFonts: true, disableFontFace: true });
const doc = await task.promise;
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i);
  const viewport = page.getViewport({ scale: 1 });
  const canvas = createCanvas(viewport.width, viewport.height);
  await page.render({
    canvasContext: canvas.getContext("2d"),
    viewport,
    canvas,
  }).promise;
  await fs.writeFile(
    `test-results/magazine-render-${i}.png`,
    canvas.toBuffer("image/png"),
  );
  console.log(
    `Rendered PDF page ${i}: ${Math.round(viewport.width)} × ${Math.round(viewport.height)}`,
  );
}
await task.destroy();
