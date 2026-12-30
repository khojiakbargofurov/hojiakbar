import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { base, route, slugs, urlFor, type Params } from "@/routes";
import { contacts, languages, languageSettings, profile, type Language } from "@/content";
import { Home, CaseStudy, Article, Footer } from "@/components/sections";

const name = `${profile.firstName} ${profile.lastName}`;

function ProfileSchema({ lang }: { lang: Language }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: new URL(urlFor(lang), base).href,
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      "@id": new URL("/#person", base).href,
      name,
      alternateName: profile.alternateNames,
      url: base.href,
      image: new URL(profile.portrait, base).href,
      jobTitle: profile.role[lang],
      description: profile.intro[lang],
      sameAs: [contacts.LinkedIn, contacts.GitHub, contacts.Instagram, contacts.Telegram],
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function generateStaticParams() {
  return languages.flatMap((l) =>
    slugs.map((s) => ({ path: urlFor(l, s).split("/").filter(Boolean) })),
  );
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug, project, post } = route((await params).path);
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
        <>
          <ProfileSchema lang={lang} />
          <Home lang={lang} />
        </>
      )}
      <Footer lang={lang} />
    </>
  );
}
