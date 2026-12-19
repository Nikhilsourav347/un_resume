import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const url = process.env.PREVIEW_URL || "http://localhost:4173/un_resume/";
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 1000 },
    acceptDownloads: true,
  });
  const page = await context.newPage();
  const errors = [];
  const failures = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (
      response.status() >= 400 &&
      new URL(response.url()).origin === new URL(url).origin
    )
      failures.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page
    .getByRole("heading", { name: "G NIKHIL SOURAV.", exact: true })
    .waitFor();
  assert.equal(await page.locator("main section").count(), 13);
  assert.equal(await page.locator("main .film-poster img").count(), 5);
  assert.equal(await page.locator("main .artist-art img").count(), 4);
  assert.deepEqual(
    await page.locator("img").evaluateAll(async (images) => {
      await Promise.all(images.map((img) => img.decode()));
      return images.filter((img) => !img.naturalWidth).map((img) => img.src);
    }),
    [],
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.getByRole("button", { name: "CHAPTERS", exact: true }).click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /03.*The cinema/ })
      .click();
    assert.equal(new URL(page.url()).pathname, "/un_resume/");
    assert.equal(new URL(page.url()).hash, "#cinema");
  }
  const credits = await context.request.get(
    new URL("artwork-credits.html", url).href,
  );
  assert.equal(credits.status(), 200);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page
    .getByRole("button", { name: "TAKE MY STORY", exact: true })
    .click();
  const downloadEvent = page.waitForEvent("download", { timeout: 60000 });
  await page.locator('[data-download="square"]').click();
  const download = await downloadEvent;
  const file = await download.path();
  const bytes = await fs.readFile(file);
  assert.equal(bytes.readUInt32BE(16), 1080);
  assert.equal(bytes.readUInt32BE(20), 1080);
  await page.keyboard.press("Escape");
  await page.goto(url, { waitUntil: "networkidle" });
  await page.screenshot({ path: "test-results/pages-live.png" });
  assert.deepEqual(errors, []);
  assert.deepEqual(failures, []);
  console.log(
    `PASS ${url}: desktop/mobile render, 13 chapters, nine images, navigation, credits, and 1080px PNG download; no failed assets or JavaScript errors`,
  );
} finally {
  await browser.close();
}
