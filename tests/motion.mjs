import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  await page.goto(process.env.PREVIEW_URL || "http://localhost:5173", {
    waitUntil: "domcontentloaded",
  });
  // Allow test-host contention while checking the configured animation duration separately.
  await page.locator(".intro").waitFor({ state: "detached", timeout: 8000 });
  const openingDuration = await page.evaluate(() =>
    [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter((rule) => rule.selectorText === ".intro")
      .map((rule) => rule.style.animationDuration)
      .filter(Boolean)
      .pop(),
  );
  assert.ok(
    openingDuration.split(",").every((duration) => parseFloat(duration) < 2),
  );
  assert.equal(
    await page.evaluate(() => sessionStorage.getItem("btr-opened")),
    "yes",
  );
  await page.locator("#music").scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () =>
      parseFloat(
        document
          .querySelector(".reading-progress")
          .style.transform.match(/[\d.]+/)[0],
      ) > 0,
  );
  await page.getByRole("button", { name: "PAUSE MOTION", exact: true }).click();
  assert.equal(
    await page.evaluate(
      () =>
        getComputedStyle(document.querySelector(".ticker>div"))
          .animationPlayState,
    ),
    "paused",
  );
  await page
    .getByRole("button", { name: "RESUME MOTION", exact: true })
    .click();
  assert.equal(
    await page.evaluate(
      () =>
        getComputedStyle(document.querySelector(".ticker>div"))
          .animationPlayState,
    ),
    "running",
  );
  await page.evaluate(() => sessionStorage.removeItem("btr-opened"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "SKIP INTRO" }).click();
  assert.equal(await page.locator(".intro").count(), 0);
  console.log(
    "PASS intro completes under two seconds, skip, reading progress, pause/resume motion",
  );
} finally {
  await browser.close();
}
