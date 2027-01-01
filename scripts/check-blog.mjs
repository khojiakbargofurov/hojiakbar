import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomBytes, createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, rm, symlink } from "node:fs/promises";
import { resolve } from "node:path";
import { once } from "node:events";
import { chromium, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

await mkdir("test-results", { recursive: true });
const dir = await mkdtemp("test-results/blog-");
const key = randomBytes(24).toString("base64url");
let server, browser;
try {
  // Isolate both local data and Next's regenerated HTML from the real portfolio.
  for (const file of ["next.config.ts", "package.json", "site.mjs", ".next"]) {
    await cp(file, dir + "/" + file, {
      recursive: true,
      filter: (path) => ![".next/cache", ".next/dev"].includes(path),
    });
  }
  await symlink(resolve("public"), dir + "/public", "dir");
  server = spawn(
    process.execPath,
    [
      resolve("node_modules/next/dist/bin/next"),
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      "0",
    ],
    {
      cwd: dir,
      env: {
        ...process.env,
        VERCEL: "",
        VERCEL_ENV: "",
        BLOG_LOCAL: "1",
        BLOB_READ_WRITE_TOKEN: "",
        BLOB_STORE_ID: "",
        ADMIN_KEY_HASH: createHash("sha256").update(key).digest("hex"),
        ADMIN_SESSION_SECRET: randomBytes(32).toString("hex"),
      },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );
  const baseURL = await new Promise((accept, reject) => {
    let output = "";
    server.stdout.on("data", (chunk) => {
      output += chunk;
      const address = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (address && output.includes("Ready")) accept(address[0]);
    });
    server.once("exit", (code) =>
      reject(new Error("Next.js exited " + code + " " + output)),
    );
  });
  browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (error) => {
    console.error(error.message);
    errors.push(error.message);
  });
  const field = (name) => page.locator('[name="' + name + '"]');
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const article = "/blog/ozbek-tili";
  const newPost = () =>
    page.getByRole("link", { name: "Yangi maqola" }).click();
  const status = (text) => expect(page.getByRole("status")).toHaveText(text);
  const html = async (path) => (await context.request.get(path)).text();
  const counts = async () => (await context.request.get("/api/views")).json();
  const record = (id) =>
    context.request.post("/api/views", { headers: { "X-Article-Id": id } });
  const checkScreen = async () => {
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      [],
    );
  };
  const adminHost = "admin.hojiakbargofurov.uz";
  const domainGet = (host, path) => context.request.get(path, {
    headers: { Host: host }, maxRedirects: 0,
  });
  const panel = await domainGet(adminHost, "/");
  assert.equal(panel.status(), 200);
  assert.match(await panel.text(), /Kirish kaliti/);
  assert.match(panel.headers()["x-robots-tag"], /noindex/);
  const old = await domainGet("hojiakbargofurov.uz", "/admin?edit=new");
  assert.equal(old.headers().location, "https://" + adminHost + "/?edit=new");
  const blog = await domainGet(adminHost, "/blog");
  assert.equal(blog.headers().location, "https://hojiakbargofurov.uz/blog");
  await page.goto("/admin");
  await expect(page.locator('input[name="key"]')).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await checkScreen();
  await field("key").fill("wrong");
  await click("Kirish →");
  await expect(page.locator("form [role=alert]")).toContainText("xato");
  await field("key").fill(key);
  await click("Kirish →");
  await newPost();
  await expect(page.locator(".tiptap")).toBeVisible();
  await field("title").fill("O‘zbek tili");
  await expect(field("slug")).toHaveValue("ozbek-tili");
  await click("Chop etish");
  await expect(page.locator("form [role=alert]")).toContainText("matnini");
  await field("title").press("Enter");
  const story = page.locator(".tiptap");
  await expect(story).toBeFocused();
  await page.keyboard.insertText("Yopiq sinov matni");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("<script>misol</script>");
  await expect(page.locator("form [role=alert]")).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 820 });
  await story.locator("p").first().dblclick();
  await click("Qalin");
  await expect(story.locator("strong")).toHaveCount(1);
  await page.screenshot({ path: "test-results/blog-editor.png" });
  await click("Havola");
  await page.locator("input[inputmode=url]").fill("https://example.com");
  await click("Qo‘llash");
  await expect(story.locator("a")).toHaveAttribute(
    "href",
    "https://example.com",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await story.locator("p").last().click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await click("Qo‘shish");
  await page.screenshot({ path: "test-results/blog-mobile.png" });
  const chooser = page.waitForEvent("filechooser");
  await click("Rasm yuklash");
  await (await chooser).setFiles("public/images/share-uz.jpg");
  await expect(story.locator("img")).toBeVisible();
  await checkScreen();
  await click("Maqola sozlamalari");
  await field("summary").fill("Maqola mazmuni");
  await click("Tayyor");
  await click("Oldindan ko‘rish");
  await expect(page.locator(".preview")).toContainText("Yopiq sinov matni");
  await expect(page.locator(".preview strong")).toHaveCount(1);
  await checkScreen();
  await click("Qoralama saqlash");
  await status("Qoralama saqlandi.");
  await checkScreen();
  const postId = new URL(await page.locator(".list h2 a").evaluate((a) => a.href))
    .searchParams.get("edit");
  assert.ok(postId);
  assert.equal((await record(postId)).status(), 404);
  assert.deepEqual(await counts(), {});
  for (const path of ["/", "/sitemap.xml", article]) {
    assert.doesNotMatch(
      await html(path),
      /Yopiq sinov matni|Maqola mazmuni|O‘zbek tili/,
    );
  }
  assert.doesNotMatch(await html("/sitemap.xml"), /blog\/ozbek-tili/);
  await page.getByText("Tahrirlash").click();
  const stale = await context.newPage();
  await stale.goto(page.url());
  await click("Chop etish");
  await status("Maqola chop etildi.");
  await stale.getByRole("button", { name: "Qoralama saqlash" }).click();
  await expect(stale.locator("form [role=alert]")).toContainText(
    "boshqa oynada",
  );
  await stale.close();
  assert.match(await html("/sitemap.xml"), /blog\/ozbek-tili/);
  assert.match(await html("/"), /Maqola mazmuni/);
  assert.match(await html("/blog"), /Maqola mazmuni/);
  assert.doesNotMatch(await html("/en"), /Maqola mazmuni/);
  const reader = await context.newPage();
  await reader.goto("/blog");
  await expect(reader.locator(".post .view-count")).toHaveText("0");
  await html(article);
  assert.deepEqual(await counts(), { [postId]: 0 });
  await reader.locator(".post").click();
  await expect(reader.locator(".article .view-count")).toHaveText("1");
  await reader.locator(".article .back").click();
  await expect(reader.locator(".post .view-count")).toHaveText("1");
  await reader.goto(article);
  await expect(reader.locator(".article .view-count")).toHaveText("1");
  await reader.reload();
  await expect(reader.locator(".article .view-count")).toHaveText("1");
  const other = await browser.newPage({ baseURL });
  await other.goto(article);
  await expect(other.locator(".article .view-count")).toHaveText("2");
  await other.goto("/");
  await other.locator(".post").scrollIntoViewIfNeeded();
  await expect(other.locator(".post .view-count")).toHaveText("2");
  await other.close();
  await page.reload();
  await expect(page.locator(".list article")).toContainText("2 ta ko‘rish");
  await expect(reader.locator(".article strong")).toHaveCount(1);
  await expect(reader.locator(".article img")).toBeVisible();
  await expect(reader.locator(".story a")).toHaveAttribute(
    "href",
    "https://example.com",
  );
  await expect(reader.locator(".article p").nth(1)).toHaveText(
    "<script>misol</script>",
  );
  await expect(reader.locator("link[hreflang]")).toHaveCount(1);
  await reader.locator(".lang").click();
  await expect(reader.locator(".options [lang=en]")).toHaveAttribute(
    "href",
    "/en/blog",
  );
  await newPost();
  await expect(page.locator(".tiptap")).toBeVisible();
  await field("title").fill("O‘zbek tili");
  await click("Qoralama saqlash");
  await expect(page.locator("form [role=alert]")).toContainText("band");
  await field("lang").selectOption("en");
  await story.click();
  await page.keyboard.insertText("Translation");
  await click("Chop etish");
  await status("Maqola chop etildi.");
  assert.match(await html("/en"), /Translation/);
  await reader.reload();
  await expect(reader.locator(".article .view-count")).toHaveText("2");
  await expect(reader.locator("link[hreflang]")).toHaveCount(2);
  await reader.locator(".lang").click();
  await expect(reader.locator(".options [lang=en]")).toHaveAttribute(
    "href",
    "/en" + article,
  );
  await reader.goto("/en" + article);
  await expect(reader.locator(".article .view-count")).toHaveAttribute(
    "aria-label", "Views: 1",
  );
  assert.equal((await counts())[postId], 2);
  await page.getByText("Tahrirlash").first().click();
  await click("Maqola sozlamalari");
  await click("Nashrdan olish");
  await status("Qoralama saqlandi.");
  assert.doesNotMatch(await html("/sitemap.xml"), /en\/blog\/ozbek-tili/);
  assert.deepEqual(await counts(), { [postId]: 2 });
  const simultaneous = await Promise.all(
    Array.from({ length: 5 }, async () => {
      const res = await fetch(baseURL + "/api/views", {
        method: "POST",
        headers: { "X-Article-Id": postId },
      });
      return (await res.json()).views;
    }),
  );
  assert.deepEqual(simultaneous.sort((a, b) => a - b), [3, 4, 5, 6, 7]);
  assert.deepEqual(await counts(), { [postId]: 7 });
  await page.getByText("Tahrirlash").last().click();
  await click("Maqola sozlamalari");
  await click("O‘chirish");
  await click("Ha, butunlay o‘chirish");
  await status("Maqola o‘chirildi.");
  assert.equal((await record(postId)).status(), 404);
  assert.deepEqual(await counts(), {});
  assert.doesNotMatch(await html(article), /Yopiq sinov matni/);
  assert.doesNotMatch(await html("/"), /Maqola mazmuni/);
  const expired = await context.newPage();
  await expired.goto("/admin?edit=new");
  await expired.locator('[name="title"]').fill("Yangi matn");
  await click("Chiqish");
  await expect(field("key")).toBeVisible();
  await expired.getByRole("button", { name: "Qoralama saqlash" }).click();
  await expect(expired.locator("form [role=alert]")).toContainText(
    "Sessiya tugadi",
  );
  await expect(expired.locator('[name="title"]')).toHaveValue("Yangi matn");
  assert.deepEqual(errors, []);
  console.log(
    "Admin login, draft privacy, preview, conflicts, translations, publishing, views, sitemap, deletion and logout OK",
  );
} finally {
  await browser?.close();
  if (server && server.exitCode === null) {
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
  await rm(dir, { recursive: true, force: true });
}
