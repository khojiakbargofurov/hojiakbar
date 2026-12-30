import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const url = process.env.TEST_URL || "http://localhost:3000";
await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  const context = await browser.newContext({ baseURL: url });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  const visit = async (path) => {
    const r = await page.goto(path, { waitUntil: "load" });
    assert.equal(r.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector("h1");
  };
  async function scan() {
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    for (const v of violations)
      errors.push([
        page.url(),
        v.id,
        ...v.nodes.map((n) => [n.target, n.failureSummary]),
      ]);
  }
  async function checkSize() {
    const w = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      innerWidth,
    ]);
    assert.equal(...w, page.url());
  }
  async function capture(name, fullPage = false) {
    await page.evaluate(() =>
      Promise.all(
        Array.from(document.images, (img) => {
          img.loading = "eager";
          return img.decode();
        }),
      ),
    );
    await page.mouse.move(0, 0);
    await page.waitForTimeout(600);
    await page.screenshot({ path: "screenshots/" + name + ".png", fullPage });
  }
  const click = (s) => page.locator(s).first().click();
  const theme = () => click(".theme");
  const sitemap = await (await context.request.get("/sitemap.xml")).text();
  const paths = Array.from(
    sitemap.matchAll(/<loc>(.+?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  assert.ok(paths.includes("/projects/prufung"));
  assert.ok(paths.includes("/en/projects/prufung"));
  assert.ok(paths.includes("/de/projects/prufung"));
  assert.ok(paths.includes("/de"));
  assert.match(
    await (await context.request.get("/robots.txt")).text(),
    /sitemap.xml/,
  );
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await visit("/");
    await page.waitForSelector(".place time:not(:empty)");
    await capture(width);
    assert.equal(
      await page
        .locator(".down svg")
        .evaluate((e) => getComputedStyle(e).animationName),
      "nudge",
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await page
        .locator(".down svg")
        .evaluate((e) => getComputedStyle(e).animationName),
      "none",
    );
    if (width === 1440) await capture("full", true);
    await scan();
    await page.keyboard.press("Tab");
    assert.equal(
      await page.evaluate(() => document.activeElement.className),
      "skip",
    );
    await page.keyboard.press("Enter");
    await theme();
    await capture(width + "-light");
    await scan();
    await click(".lang");
    await page.keyboard.press("Escape");
    assert.equal(
      await page.locator(".lang").getAttribute("aria-expanded"),
      "false",
    );
    await click(".lang");
    await click('.options [lang="en"]');
    await page.waitForSelector("html[lang=en][data-theme=light]");
    await theme();
    await page.waitForSelector("html[data-theme=dark]");
    if (width < 1001) await click(".menu");
    await click('nav a[href="#projects"]');
    await page.waitForURL("**#projects");
    await page.waitForTimeout(200);
    assert.ok(
      Math.abs((await page.locator("#projects").boundingBox()).y) < 105,
    );
    await theme();
    await click(".project");
    await page.waitForSelector(".study");
    assert.equal(
      await page.locator(".study .solid").getAttribute("href"),
      "https://ziyocode-arcane.vercel.app/",
    );
    await page.waitForSelector("html[data-theme=light]");
    await theme();
    if (width !== 768) await capture(width + "-project");
    await click(".next");
    await page.waitForURL("**/en/projects/prufung");
    await click(".lang");
    await click('.options [lang="de"]');
    await page.waitForURL("**/de/projects/prufung");
    assert.match(
      await page.locator(".study .solid").innerText(),
      /Website öffnen/,
    );
    await click(".lang");
    await click('.options [lang="en"]');
    await page.waitForURL("**/en/projects/prufung");
    await click(".next");
    await page.waitForURL("**/en/projects/ziyokids");
    await click(".back");
    await page.waitForSelector("#projects");
    await page.waitForTimeout(350);
    assert.ok(
      Math.abs((await page.locator("#projects").boundingBox()).y) < 105,
      "return scroll",
    );
    await click(".filters button:nth-child(3)");
    assert.match(await page.locator(".results").innerText(), /Programming/);
    await click(".buttons a[href='#contact']");
    assert.equal(new URL(page.url()).hash, "#contact");
    await click(".lang");
    await click('.options [lang="de"]');
    await page.waitForURL("**/de#contact");
    await page.waitForSelector("#contact a[href^='mailto:']");
    assert.match(await page.locator("#contact").innerText(), /E-Mail/);
    await page.mouse.move(0, 0);
    await page
      .locator("#contact")
      .screenshot({ path: "screenshots/" + width + "-contact.png" });
    for (const path of paths) {
      await visit(path);
      await checkSize();
      if (path.endsWith("/projects/prufung")) {
        assert.equal(
          await page.locator(".study .solid").getAttribute("href"),
          "https://prufung.uz/",
        );
        if (path === "/projects/prufung") {
          await capture(width + "-prufung", true);
          await scan();
        }
      }
      const lang = path.match(/^\/(de|en)(?:\/|$)/)?.[1] ?? "uz";
      assert.equal(await page.locator("html").getAttribute("lang"), lang);
      const slug = path.replace(/^\/(de|en)(?=\/|$)/, "");
      const alternate = await page
        .locator('link[hreflang="de"]')
        .getAttribute("href");
      assert.equal(
        new URL(alternate).pathname,
        "/de" + (slug === "/" ? "" : slug),
      );
      if (path === "/de") await capture(width + "-de");
      if (!slug || slug === "/") {
        for (const href of [
          "mailto:khojiakbar.info@gmail.com",
          "https://github.com/khojiakbargofurov",
        ]) {
          await page
            .locator('#contact a[href="' + href + '"]')
            .click({ trial: true });
        }
      }
      assert.ok(await page.locator('meta[property="og:title"]').count());
      const broken = await page.locator("a").evaluateAll((as) =>
        as
          .map((a) => new URL(a.href))
          .filter(
            (u) =>
              u.pathname === location.pathname &&
              u.hash &&
              !document.getElementById(u.hash.slice(1)),
          )
          .map((u) => u.href),
      );
      assert.deepEqual(broken, []);
      if (
        ["/projects/ziyo-code", "/en", "/de", "/de/projects/prufung"].includes(
          path,
        )
      )
        await scan();
      await theme();
      await checkSize();
      await theme();
    }
    console.log(width, "OK", paths.length, "pages");
  }
  console.log(
    JSON.stringify([...new Set(errors.map((e) => JSON.stringify(e)))], null, 2),
  );
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
