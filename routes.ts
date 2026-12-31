import { languages, projects, type Language } from "@/content";
export { base } from "./site.mjs";
export const urlFor = (lang: Language, slug = "") =>
  (lang === "uz" ? "" : "/" + lang) + slug || "/";
export const slugs = [
  "",
  "/blog",
  ...projects.map((p) => "/projects/" + p.slug),
];
export type Params = { params: Promise<{ path?: string[] }> };
export function route(path: string[] = []) {
  const lang = languages.find((l) => l === path[0]) ?? "uz";
  const parts = lang === "uz" ? path : path.slice(1);
  const slug = parts.length ? "/" + parts.join("/") : "";
  const project = projects.find((p) => slug === "/projects/" + p.slug);
  return { lang, slug, project };
}
