import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import sharp from "sharp";
import { cv, extraMotion, languages, profile } from "../content.ts";

const url = process.env.TEST_URL || "http://localhost:3000";
const canonicalOrigin = "https://hojiakbargofurov.uz";
const screenshots = process.env.SCREENSHOT_DIR || "screenshots";
await mkdir(screenshots, { recursive: true });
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
    await page.screenshot({ path: screenshots + "/" + name + ".png", fullPage });
  }
  const click = (s) => page.locator(s).first().click();
  const theme = () => click(".theme");
  async function checkEffects() {
    const position = () =>
      page
        .locator(".portrait")
        .evaluate((el) => el.style.getPropertyValue("--drift-x"));
    const switchTheme = async (name, animated) => {
      await theme();
      await page.waitForSelector(`html[data-theme="${name}"]`);
      if (animated) {
        await page.waitForFunction(() =>
          document
            .getAnimations()
            .some((a) => a.animationName === "theme-reveal"),
        );
        await page.waitForSelector("html.theme-wipe", { state: "detached" });
      } else {
        assert.equal(await page.locator("html.theme-wipe").count(), 0);
      }
    };
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const path of ["/", "/?effects=off"]) {
      const enabled = extraMotion && path === "/";
      await visit(path);
      await page.waitForSelector(".place time:not(:empty)");
      await page.mouse.move(1200, 400);
      if (enabled) await page.waitForSelector('.portrait[style*="--drift-x"]');
      assert.equal(Boolean(await position()), enabled);
      await switchTheme("light", enabled);
      await switchTheme("dark", enabled);
      const card = page.locator(".project").first();
      await card.hover();
      if (enabled) await page.waitForSelector(".project.lit");
      assert.equal(await page.locator(".project.lit").count(), Number(enabled));
      await page.mouse.move(0, 0);
      await page.waitForSelector(".project.lit", { state: "detached" });
    }
  }
  const animation = (selector, pseudo = null) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, part) => getComputedStyle(el, part).animationName, pseudo);
  async function reveal(selector) {
    await page
      .locator(selector)
      .first()
      .evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
    await page.waitForSelector(selector + ".arrived");
    assert.equal(await animation(selector), "rise");
    await checkSize();
  }
  const sitemap = await (await context.request.get("/sitemap.xml")).text();
  const paths = Array.from(
    sitemap.matchAll(/<loc>(.+?)<\/loc>/g),
    (m) => {
      const location = new URL(m[1]);
      assert.equal(location.origin, canonicalOrigin);
      return location.pathname;
    },
  );
  assert.ok(paths.includes("/projects/prufung"));
  assert.ok(paths.includes("/en/projects/prufung"));
  assert.ok(paths.includes("/de/projects/prufung"));
  assert.ok(paths.includes("/de"));
  const robots = await (await context.request.get("/robots.txt")).text();
  for (const lang of languages) {
    const response = await context.request.get("/images/share-" + lang + ".jpg");
    assert.equal(response.status(), 200);
    const { width, height, format } = await sharp(await response.body()).metadata();
    assert.deepEqual([width, height, format], [1200, 630, "jpeg"]);
  }
  assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
  await checkEffects();
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await visit("/");
    await page.waitForSelector(".place time:not(:empty)");
    assert.equal(await animation(".signature"), "sign");
    assert.equal(await animation(".front .orbit-dot"), "orbit");
    assert.equal(await animation(".copy h1 span"), "rise");
    await page
      .locator(".signature")
      .evaluate((el) =>
        Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)),
      );
    await capture(width);
    assert.equal(await animation(".down svg"), "nudge");
    await reveal(".project:first-child");
    await reveal(".timeline li:first-child");
    assert.equal(await animation(".timeline li", "::after"), "trace");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const selector of [
      ".down svg",
      ".signature",
      ".front .orbit-dot",
      ".copy h1 span",
      ".project",
      ".timeline li",
    ]) {
      assert.equal(await animation(selector), "none");
    }
    assert.equal(await animation(".timeline li", "::after"), "none");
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
      "https://arcade.hojiakbargofurov.uz/",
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
      .screenshot({ path: screenshots + "/" + width + "-contact.png" });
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
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
      for (const href of [canonical, ogUrl]) {
        assert.equal(new URL(href).href, canonicalOrigin + path);
      }
      for (const language of languages) {
        const alternate = page.locator(`link[hreflang="${language}"]`);
        const prefix = language === "uz" ? "" : "/" + language;
        const target = prefix + (slug === "/" ? "" : slug) || "/";
        if (slug.startsWith("/blog/") && !paths.includes(target)) {
          assert.equal(await alternate.count(), 0);
        } else {
          assert.equal(new URL(await alternate.getAttribute("href")).href, canonicalOrigin + target);
        }
      }
      if (path === "/de") await capture(width + "-de");
      if (!slug || slug === "/") {
        for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
          assert.equal(await page.locator(selector).getAttribute("content"),
            canonicalOrigin + "/images/share-" + lang + ".jpg");
        }
        const schema = JSON.parse(
          await page.locator('script[type="application/ld+json"]').textContent(),
        );
        assert.equal(schema["@type"], "ProfilePage");
        assert.equal(schema.url, canonicalOrigin + path);
        assert.equal(schema.inLanguage, lang);
        assert.equal(schema.mainEntity["@type"], "Person");
        assert.equal(schema.mainEntity["@id"], canonicalOrigin + "/#person");
        assert.equal(schema.mainEntity.name, cv.name.uz);
        assert.ok(schema.mainEntity.alternateName.includes(cv.name.en));
        assert.equal(schema.mainEntity.jobTitle, profile.role[lang]);
        const button = page.locator("#about a[download]");
        assert.equal(await button.getAttribute("href"), cv.file[lang]);
        assert.ok((await button.textContent()).includes(cv.download[lang]));
        const [file] = await Promise.all([
          page.waitForEvent("download"),
          button.click(),
        ]);
        assert.equal(file.suggestedFilename(), cv.file[lang].split("/").pop());
        const data = await readFile(await file.path());
        assert.equal(data.subarray(0, 5).toString(), "%PDF-");
        assert.deepEqual(data, await readFile("public" + cv.file[lang]));
        assert.ok(
          (await page.locator(".timeline").innerText()).includes("AI Coding"),
        );
        assert.equal(
          await page
            .locator(".timeline")
            .getByText("Najot Ta’lim", { exact: true })
            .count(),
          2,
        );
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
