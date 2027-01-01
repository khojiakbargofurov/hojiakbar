import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { get, put } from "@vercel/blob";
import { metric } from "@vercel/functions";
import type { Post, Language } from "@/content";
import { route } from "@/routes";

const key = "blog/articles.json";
type Snapshot = { articles: Post[]; etag?: string };
export const local =
  !process.env.VERCEL &&
  !process.env.VERCEL_ENV &&
  process.env.BLOG_LOCAL === "1";
export const configured = () =>
  Boolean(
    local || process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID,
  );
export class EditConflict extends Error {}

const localFile = join(process.cwd(), ".local-blog", "articles.json");

function readLocal(): Snapshot {
  try {
    const data = readFileSync(localFile, "utf8");
    const articles = JSON.parse(data);
    if (!Array.isArray(articles)) throw Error("Invalid article data");
    return { articles, etag: createHash("sha256").update(data).digest("hex") };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT")
      return { articles: [] };
    throw error;
  }
}

async function timed<T>(operation: "read" | "write", run: () => Promise<T>) {
  const start = performance.now();
  let outcome = "error";
  try {
    const result = await run();
    outcome = "ok";
    return result;
  } finally {
    metric("blog.storage", 1, { operation, outcome });
    metric("blog.duration_ms", performance.now() - start, {
      operation,
      outcome,
    });
  }
}

export async function readArticles(): Promise<Snapshot> {
  if (local) return readLocal();
  if (!configured()) {
    if (process.env.VERCEL_ENV === "production")
      throw Error("Missing blog storage");
    return { articles: [] };
  }
  return timed("read", async () => {
    const file = await get(key, { access: "private", useCache: false });
    if (!file) return { articles: [] };
    if (file.statusCode !== 200) throw Error("Unexpected blog response");
    const articles = await new Response(file.stream).json();
    if (!Array.isArray(articles)) throw Error("Invalid article data");
    return { articles, etag: file.blob.etag };
  });
}

export async function writeArticles({ articles, etag }: Snapshot) {
  if (local) {
    // Keep the version check and replacement together on the single local server.
    if (readLocal().etag !== etag) throw new EditConflict();
    mkdirSync(".local-blog", { recursive: true, mode: 0o700 });
    const temp = localFile + "." + randomUUID();
    writeFileSync(temp, JSON.stringify(articles, null, 2), {
      mode: 0o600,
      flag: "wx",
    });
    renameSync(temp, localFile);
    return;
  }
  return timed("write", () =>
    put(key, JSON.stringify(articles), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: Boolean(etag),
      ifMatch: etag,
    }),
  );
}

// Cache only within the current server render. Never pass drafts to client components.
export const published = cache(async () => {
  const { articles } = await readArticles();
  return articles.filter((p) => p.published);
});

export async function summaries(lang: Language) {
  return (await published())
    .filter((p) => p.lang === lang)
    .map(({ id, title, slug, summary, topic }) => ({
      id,
      title,
      slug,
      summary,
      topic,
    }));
}

export async function pageData(path?: string[]) {
  const info = route(path);
  const versions = /^\/blog\/[a-z0-9-]{1,80}$/.test(info.slug)
    ? (await published()).filter((p) => info.slug === "/blog/" + p.slug)
    : [];
  const post = versions.find((p) => p.lang === info.lang);
  return { ...info, post, translations: versions.map((p) => p.lang) };
}
