import { chromium } from "playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
import path from "node:path";
import JSZip from "jszip";

const base = process.env.PREVIEW_URL || "http://localhost:5173";
const out = path.resolve("test-results");
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
  permissions: ["clipboard-read", "clipboard-write"],
  acceptDownloads: true,
});
const page = await context.newPage();
const errors = [];
const failed = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text());
});
page.on("requestfailed", (r) => failed.push(r.url()));
try {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.title(), "G Nikhil Sourav — Beyond the Resume");
  assert.equal(await page.locator("main h1").count(), 1);
  assert.equal(await page.locator('main .film-poster>img').count(),5,'All five real movie posters are present');
  assert.equal(await page.locator('main .artist-art>img').count(),4,'All four real artist photos are present');
  const brokenImages=await page.locator('img').evaluateAll(async images=>{await Promise.all(images.map(img=>img.decode().catch(()=>{})));return images.filter(img=>!img.naturalWidth).map(img=>img.src)});
  assert.deepEqual(brokenImages,[],'Every real image loads and decodes');
  assert.equal(await page.locator("[data-export-section]").count(), 13);
  const anchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .filter((a) => !document.getElementById(a.hash.slice(1)))
        .map((a) => a.hash),
    );
  assert.deepEqual(anchors, []);
  for (const [name, width, height] of [
    ["desktop", 1440, 1000],
    ["tablet", 768, 1024],
    ["mobile", 390, 844],
    ["small-mobile", 320, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => scrollTo(0, 0));
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${name}: horizontal overflow`,
    );
    await page.screenshot({ path: path.join(out, `${name}.png`) });
    for (const id of [
      "identity",
      "cinema",
      "music",
      "turning",
      "mask",
      "choice",
      "thoughts",
      "manifesto",
      "becoming",
      "epilogue",
    ]) {
      const node = page.locator(`#${id}`);
      await node.screenshot({
        path: path.join(out, `${name}-${id}.png`),
        style:
          ".header,.skip-link,.page-dots { visibility: hidden !important; }",
      });
    }
    const clipped = await page
      .locator("main h1,main h2,main h3,main blockquote")
      .evaluateAll((nodes) =>
        nodes
          .filter((el) => {
            const rect = el.getBoundingClientRect();
            const section = el.closest("section").getBoundingClientRect();
            return (
              rect.right > section.right + 2 || rect.left < section.left - 2
            );
          })
          .map((el) => el.textContent.slice(0, 80)),
      );
    assert.deepEqual(clipped, [], `${name}: clipped headings`);
    console.log(`PASS ${name}: layout, chapters, no overflow`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => scrollTo(0, 0));
  await page
    .getByRole("button", { name: "CHAPTERS", exact: false })
    .first()
    .click();
  const menu = page.getByRole("dialog", { name: "Inside this edition" });
  assert.equal(await menu.locator("nav a").count(), 8);
  await menu.getByRole("link", { name: /03.*The cinema/ }).click();
  await page.waitForURL("**/#cinema");
  assert.equal(await menu.count(), 0);
  await page
    .getByRole("button", { name: "TAKE MY STORY", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Take my story with you" });
  await dialog.getByRole("button", { name: "COPY STORY LINK" }).click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    page.url(),
  );
  console.log("PASS chapter navigation, modal, clipboard");
  const sizes = {
    identity: [1440, 2560],
    portrait: [1080, 1350],
    square: [1080, 1080],
    turning: [1080, 1350],
    responsibility: [1080, 1350],
    choice: [1080, 1350],
  };
  for (const type of [
    "identity",
    "portrait",
    "square",
    "turning",
    "responsibility",
    "choice",
    "magazine",
    "full",
  ]) {
    const promise = page.waitForEvent("download", { timeout: 180000 });
    await dialog.locator(`[data-download="${type}"]`).click();
    const download = await promise;
    const file = path.join(out, download.suggestedFilename());
    await download.saveAs(file);
    assert.equal(await download.failure(), null);
    const buffer = await fs.readFile(file);
    assert.ok(buffer.length > 10000, `${type}: empty download`);
    if (sizes[type]) {
      assert.equal(buffer.readUInt32BE(16), sizes[type][0]);
      assert.equal(buffer.readUInt32BE(20), sizes[type][1]);
    }
    if (type === "magazine") {
      assert.equal(buffer.subarray(0, 4).toString(), "%PDF");
      const pages = buffer.toString("latin1").match(/\/Type \/Page\b/g);
      assert.equal(pages.length, 8);
    }
    if (type === "full" && file.endsWith(".zip")) {
      const zip = await JSZip.loadAsync(buffer);
      const pngs = Object.keys(zip.files).filter((x) => x.endsWith(".png"));
      assert.equal(pngs.length, 13);
      for (const png of pngs) {
        const b = await zip.file(png).async("nodebuffer");
        assert.equal(b.readUInt32BE(16), 2880);
        assert.ok(b.length > 10000);
      }
    }
    await page.waitForFunction(
      () => !document.querySelector('[data-download="identity"]').disabled,
    );
    console.log(
      `PASS ${type}: ${download.suggestedFilename()} (${Math.round(buffer.length / 1024)} KB)`,
    );
  }
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("dialog").count(), 0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    window.__shared = null;
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (payload) => {
        window.__shared = payload;
      },
    });
  });
  await page
    .getByRole("button", { name: "TAKE MY STORY WITH YOU", exact: true })
    .click();
  await page.getByRole("button", { name: "SHARE", exact: true }).click();
  const shared = await page.evaluate(() => window.__shared);
  assert.equal(shared.url, page.url());
  assert.ok(shared.title.includes("G NIKHIL SOURAV"));
  await page.keyboard.press("Escape");
  await page.evaluate(() => {
    const shelf = document.querySelector(".export-shelf");
    shelf.style.position = "absolute";
    shelf.style.left = "0";
    shelf.style.top = "0";
    shelf.style.zIndex = "500";
  });
  await page.setViewportSize({ width: 1500, height: 1200 });
  for (const node of await page.locator(".magazine-page").all()) {
    const i = await node.getAttribute("data-magazine-page");
    await node.screenshot({ path: path.join(out, `magazine-source-${i}.png`) });
  }
  const overflow = await page.locator(".magazine-page").evaluateAll((pages) =>
    pages.flatMap((page) => {
      const folio = page
        .querySelector(".magazine-folio")
        .getBoundingClientRect();
      return [
        ...page.querySelectorAll(
          ".magazine-body p,.magazine-body h2,.magazine-body h3,.magazine-body blockquote,.magazine-body cite,.magazine-body .hand",
        ),
      ]
        .filter((el) => el.getBoundingClientRect().bottom > folio.top - 5)
        .map((el) => ({
          page: page.dataset.magazinePage,
          text: el.textContent.slice(0, 100),
          bottom: el.getBoundingClientRect().bottom - folio.top,
        }));
    }),
  );
  console.log("MAGAZINE OVERFLOW", JSON.stringify(overflow));
  assert.deepEqual(overflow, [], "Magazine body overlaps folio");
  assert.deepEqual(errors, [], "Browser errors");
  assert.deepEqual(failed, [], "Failed assets");
  console.log(
    "PASS native-share integration, PDF page count, browser errors, assets",
  );
  await fs.writeFile(
    path.join(out, "qa-report.json"),
    JSON.stringify(
      { result: "PASS", date: new Date().toISOString(), sizes, errors, failed },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
