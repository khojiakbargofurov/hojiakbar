import { posts, projects, type Language } from "@/content";
export const base = new URL(process.env.SITE_URL || "http://localhost:3000");
export const languages: Language[] = ["uz", "en"];
export const urlFor = (lang: Language, slug = "") =>
  (lang === "en" ? "/en" : "") + slug || "/";
export const slugs = [
  "",
  ...projects.map((p) => "/projects/" + p.slug),
  ...posts.map((p) => "/blog/" + p.slug),
];
export type Params = { params: Promise<{ path?: string[] }> };
export function route(path: string[] = []) {
  const lang: Language = path[0] === "en" ? "en" : "uz";
  const parts = lang === "en" ? path.slice(1) : path;
  const slug = parts.length ? "/" + parts.join("/") : "";
  const project = projects.find((p) => slug === "/projects/" + p.slug);
  const post = posts.find((p) => slug === "/blog/" + p.slug);
  return { lang, slug, project, post };
}
