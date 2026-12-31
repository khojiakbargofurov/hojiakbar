"use server";

import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { BlobPreconditionFailedError } from "@vercel/blob";
import { languages, topics, type Post, type Language } from "@/content";
import { EditConflict, readArticles, writeArticles } from "@/lib/articles";
import { urlFor } from "@/routes";
import { adminPath, session } from "./session";
import { getSchema } from "@tiptap/core";
import { extensions } from "./extensions";
import { excerpt, maxStoryBytes, safeHref, safeImage } from "@/lib/story";

const schema = getSchema(extensions);

export async function login(form: FormData) {
  const auth = await session();
  const input = String(form.get("key") ?? "").trim();
  const digest = createHash("sha256").update(input).digest();
  if (
    !timingSafeEqual(digest, Buffer.from(process.env.ADMIN_KEY_HASH!, "hex"))
  ) {
    redirect((await adminPath()) + "?error=key");
  }
  auth.owner = true;
  await auth.save();
  redirect(await adminPath());
}

export async function logout() {
  (await session()).destroy();
  redirect(await adminPath());
}

export async function changeArticle(form: FormData) {
  if (!(await session()).owner)
    return "Sessiya tugadi. Matnni nusxalang va qayta kiring.";
  const field = (key: string) => String(form.get(key) ?? "").trim();
  const id = field("id");
  const intent = field("intent");
  if (!["draft", "publish", "delete"].includes(intent)) return "Noma’lum amal.";
  const conflict =
    "Maqola boshqa oynada o‘zgargan. Matningizni nusxalab, sahifani yangilang.";
  const lang = field("lang") as Language;
  const topic = field("topic") as Post["topic"];
  const slug = field("slug");
  const title = field("title");
  const summary = field("summary");
  const body = field("body");
  const next: Post = {
    id: id || randomUUID(),
    lang,
    slug,
    topic,
    title,
    summary,
    body,
    format: "rich",
    autoSummary: !summary,
    published: intent === "publish",
    updated: new Date().toISOString(),
  };
  let prev: Post | undefined;
  try {
    const snapshot = await readArticles();
    prev = snapshot.articles.find((p) => p.id === id);
    if (id && (!prev || prev.updated !== field("updated"))) return conflict;
    const rest = snapshot.articles.filter((p) => p.id !== id);
    if (intent === "delete") {
      if (!prev || field("confirm") !== "yes") return "O‘chirishni tasdiqlang.";
      snapshot.articles = rest;
    } else {
      if (!languages.includes(lang) || !Object.hasOwn(topics, topic))
        return "Til va mavzuni tanlang.";
      if (!title || title.length > 150 || summary.length > 320)
        return "Sarlavha yoki qisqa mazmun uzunligini tekshiring.";
      if (Buffer.byteLength(body) > maxStoryBytes)
        return "Maqola hajmi katta. Rasmlar sonini kamaytiring.";
      try {
        const doc = schema.nodeFromJSON(JSON.parse(body));
        if (doc.type !== schema.topNodeType) throw Error();
        doc.check();
        doc.descendants((node) => {
          if (node.type.name === "image" && !safeImage(node.attrs.src))
            throw Error();
          for (const mark of node.marks) {
            if (mark.type.name === "link" && !safeHref(mark.attrs.href))
              throw Error();
          }
        });
        const text = doc.textBetween(0, doc.content.size, "\n", "\n").trim();
        if (text.length > 60000)
          return "Matn 60 000 belgidan oshmasligi kerak.";
        if (next.published && !text)
          return "Chop etish uchun maqola matnini yozing.";
        next.summary = summary || excerpt(text);
        next.body = JSON.stringify(doc.toJSON());
      } catch {
        return "Maqola formati, havola yoki rasmni tekshiring.";
      }
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 80)
        return "Manzilda kichik lotin harflari, raqam va so‘zlar orasida defis ishlating.";
      if (rest.some((p) => p.slug === slug && p.lang === lang))
        return "Bu tilda shu manzil band. Boshqa manzil kiriting.";
      snapshot.articles = [next, ...rest];
    }
    await writeArticles(snapshot);
  } catch (err) {
    if (
      err instanceof EditConflict ||
      err instanceof BlobPreconditionFailedError
    )
      return conflict;
    return "Saqlab bo‘lmadi. Matnni nusxalab, yana urinib ko‘ring.";
  }
  const changed = new Set([prev?.slug, intent === "delete" ? null : next.slug]);
  for (const language of languages) {
    revalidatePath(urlFor(language));
    revalidatePath(urlFor(language, "/blog"));
    for (const path of changed)
      if (path) revalidatePath(urlFor(language, "/blog/" + path));
  }
  revalidatePath("/sitemap.xml");
  redirect((await adminPath()) + "?done=" + intent);
}
