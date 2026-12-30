import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.error(e));
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") console.log(m.text());
  });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(550);
    await page.screenshot({ path: "screenshots/" + width + ".png" });
    console.log(
      width,
      await page.evaluate(() => document.documentElement.scrollWidth),
    );
  }
} finally {
  await browser.close();
}
