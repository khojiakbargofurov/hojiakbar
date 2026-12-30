import { base, languages, slugs, urlFor } from "@/routes";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return languages.flatMap((lang) =>
    slugs.map((slug) => ({ url: new URL(urlFor(lang, slug), base).href })),
  );
}
