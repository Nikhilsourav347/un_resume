import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";

const base = "/un_resume/";
const output = path.resolve("dist");
const html = await fs.readFile(path.join(output, "index.html"), "utf8");
assert.ok(
  !html.includes("/src/main.jsx"),
  "Pages must serve compiled JavaScript, not the Vite source entry",
);
assert.match(
  html,
  /<script[^>]+src="\/un_resume\/assets\/[^\"]+\.js"/,
  "The built entry must use the repository path",
);
const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(
  (match) => match[1],
);
for (const reference of references) {
  if (/^(https?:|data:|#)/.test(reference)) continue;
  assert.ok(
    reference.startsWith(base),
    `Asset escapes the GitHub Pages project path: ${reference}`,
  );
  await fs.access(path.join(output, reference.slice(base.length)));
}
const artwork = JSON.parse(
  await fs.readFile("src/artwork-manifest.json", "utf8"),
);
for (const image of artwork) await fs.access(path.join(output, image.file));
await fs.access(path.join(output, "artwork-credits.html"));
const cssFiles = (await fs.readdir(path.join(output, "assets"))).filter(
  (file) => file.endsWith(".css"),
);
let fonts = 0;
for (const file of cssFiles) {
  const css = await fs.readFile(path.join(output, "assets", file), "utf8");
  for (const match of css.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) {
    const reference = match[1];
    if (/^(data:|https?:|#)/.test(reference)) continue;
    const asset = reference.startsWith(base)
      ? path.join(output, reference.slice(base.length))
      : path.resolve(output, "assets", reference);
    await fs.access(asset);
    if (/\.woff2?$/.test(asset)) fonts++;
  }
}
console.log(
  `PASS Pages build: compiled entry, ${references.length} HTML assets, ${artwork.length} images, ${fonts} font references, and image credits under ${base}`,
);
