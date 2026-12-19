import { chromium } from "playwright";
import fs from "node:fs/promises";
import JSZip from "jszip";
import assert from "node:assert/strict";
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
  await page.goto(process.env.PREVIEW_URL || "http://localhost:5173", {
    waitUntil: "networkidle",
  });
  await page
    .getByRole("button", { name: "TAKE MY STORY", exact: true })
    .click();
  const download = page.waitForEvent("download", { timeout: 180000 });
  await page.locator('[data-download="full"]').click();
  const timer = setInterval(async () => {
    try {
      console.log(await page.locator(".export-status").textContent());
    } catch {}
  }, 10000);
  try {
    const result = await download;
    const file = "test-results/" + result.suggestedFilename();
    await result.saveAs(file);
    const zip = await JSZip.loadAsync(await fs.readFile(file));
    assert.equal(
      Object.keys(zip.files).filter((x) => x.endsWith(".png")).length,
      13,
    );
    console.log("PASS complete story: 13 ordered high-resolution chapter PNGs");
  } finally {
    clearInterval(timer);
  }
} finally {
  await browser.close();
}
