import { base, slugs, urlFor } from "@/routes";
import { languages } from "@/content";
import { published } from "@/lib/articles";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = languages.flatMap((lang) =>
    slugs.map((slug) => ({ url: new URL(urlFor(lang, slug), base).href })),
  );
  const articles = (await published()).map((post) => ({
    url: new URL(urlFor(post.lang, "/blog/" + post.slug), base).href,
    lastModified: post.updated,
  }));
  return [...fixed, ...articles];
}
