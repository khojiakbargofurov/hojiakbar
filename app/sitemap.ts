import { base, slugs, urlFor } from "@/routes";
import { languages } from "@/content";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return languages.flatMap((lang) =>
    slugs.map((slug) => ({ url: new URL(urlFor(lang, slug), base).href })),
  );
}
