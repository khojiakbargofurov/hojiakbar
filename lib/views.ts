import "server-only";
import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { local } from "./articles";

// Keep traffic independent of the article editor's version checks.
const key = "blog/views.json";
const file = join(process.cwd(), ".local-blog", "views.json");
type Counts = Record<string, number>;

function parse(text: string): Counts {
  const counts = JSON.parse(text);
  if (
    !counts ||
    typeof counts !== "object" ||
    Array.isArray(counts) ||
    !Object.values(counts).every(
      (n) => typeof n === "number" && Number.isSafeInteger(n) && n >= 0,
    )
  )
    throw Error("Invalid blog view counts");
  return counts;
}

function readLocal(): Counts {
  try {
    return parse(readFileSync(file, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

async function readBlob(): Promise<{ counts: Counts; etag?: string }> {
  const data = await get(key, { access: "private", useCache: false });
  if (!data) return { counts: {} };
  if (data.statusCode !== 200 || !data.blob.etag)
    throw Error("Unexpected view count response");
  return {
    counts: parse(await new Response(data.stream).text()),
    etag: data.blob.etag,
  };
}

export async function readViews() {
  return local ? readLocal() : (await readBlob()).counts;
}

export async function incrementViews(id: string) {
  if (local) {
    // No await between reading and replacing the file on the local server.
    const counts = readLocal();
    counts[id] = (counts[id] ?? 0) + 1;
    mkdirSync(".local-blog", { recursive: true, mode: 0o700 });
    const temp = file + "." + randomUUID();
    writeFileSync(temp, JSON.stringify(counts), { mode: 0o600, flag: "wx" });
    renameSync(temp, file);
    return counts[id];
  }

  for (let attempt = 0; ; attempt++) {
    const { counts, etag } = await readBlob();
    counts[id] = (counts[id] ?? 0) + 1;
    try {
      await put(key, JSON.stringify(counts), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: Boolean(etag),
        ifMatch: etag,
      });
      return counts[id];
    } catch (error) {
      // A concurrent first write can also fail because the file now exists.
      const conflict =
        error instanceof BlobPreconditionFailedError ||
        (!etag &&
          error instanceof Error &&
          /already exists/i.test(error.message));
      if (!conflict || attempt >= 5) throw error;
      await wait((1 + Math.random()) * 40 * 2 ** attempt);
    }
  }
}
