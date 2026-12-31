import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { base, slugs, urlFor, type Params } from "@/routes";
import {
  nav,
  contacts,
  languages,
  languageSettings,
  profile,
  type Language,
} from "@/content";
import { Home, CaseStudy, Article, Footer } from "@/components/sections";

import { Blog } from "@/components/interactive";
import { pageData, summaries } from "@/lib/articles";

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
      sameAs: [
        contacts.LinkedIn,
        contacts.GitHub,
        contacts.Instagram,
        contacts.Telegram,
      ],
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
  const { lang, slug, project, post, translations } = await pageData(
    (await params).path,
  );
  const title = project
    ? project.name + " — " + name
    : post
      ? post.title + " — " + name
      : slug === "/blog"
        ? nav.blog[lang] + " — " + name
        : name + " — " + profile.role[lang];
  const description =
    post?.summary ?? (project?.summary ?? profile.intro)[lang];
  const image = project?.image.endsWith(".webp")
    ? { url: project.image, alt: project.name }
    : {
        url: "/images/share-" + lang + ".jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: name + " — " + profile.role[lang],
      };
  const url = urlFor(lang, slug);
  return {
    title,
    description,
    metadataBase: base,
    icons: { icon: "/icon.svg" },
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        (post ? translations : languages).map((l) => [l, urlFor(l, slug)]),
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    openGraph: {
      title,
      description,
      url,
      siteName: name,
      locale: languageSettings[lang].locale,
      type: post ? "article" : "website",
      images: [image],
    },
  };
}
export default async function Page({ params }: Params) {
  const { lang, slug, project, post } = await pageData((await params).path);
  if (slug && slug !== "/blog" && !project && !post) notFound();
  return (
    <>
      {project ? (
        <CaseStudy project={project} lang={lang} />
      ) : post ? (
        <Article post={post} lang={lang} />
      ) : slug === "/blog" ? (
        <section className="wrap study" id="blog">
          <h1>{nav.blog[lang]}</h1>
          <Blog lang={lang} posts={await summaries(lang)} />
        </section>
      ) : (
        <>
          <ProfileSchema lang={lang} />
          <Home lang={lang} posts={await summaries(lang)} />
        </>
      )}
      <Footer lang={lang} />
    </>
  );
}
