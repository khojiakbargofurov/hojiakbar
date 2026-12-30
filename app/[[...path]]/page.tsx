import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { base, route, slugs, urlFor, type Params } from "@/routes";
import { languages, languageSettings, profile } from "@/content";
import { Home, CaseStudy, Article, Footer } from "@/components/sections";

export function generateStaticParams() {
  return languages.flatMap((l) =>
    slugs.map((s) => ({ path: urlFor(l, s).split("/").filter(Boolean) })),
  );
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug, project, post } = route((await params).path);
  const name = profile.firstName + " " + profile.lastName;
  const title = project
    ? project.name + " — " + name
    : post
      ? post.title[lang] + " — " + name
      : name + " — " + profile.role[lang];
  const description = (project?.summary ?? post?.summary ?? profile.intro)[
    lang
  ];
  const url = urlFor(lang, slug);
  return {
    title,
    description,
    metadataBase: base,
    icons: { icon: "/icon.svg" },
    alternates: {
      canonical: url,
      languages: Object.fromEntries(languages.map((l) => [l, urlFor(l, slug)])),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: name,
      locale: languageSettings[lang].locale,
      type: post ? "article" : "website",
      images: [
        project?.image.endsWith(".webp") ? project.image : profile.portrait,
      ],
    },
  };
}
export default async function Page({ params }: Params) {
  const { lang, slug, project, post } = route((await params).path);
  if (slug && !project && !post) notFound();
  return (
    <>
      {project ? (
        <CaseStudy project={project} lang={lang} />
      ) : post ? (
        <Article post={post} lang={lang} />
      ) : (
        <Home lang={lang} />
      )}
      <Footer lang={lang} />
    </>
  );
}
