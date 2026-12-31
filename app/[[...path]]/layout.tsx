import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/mrs-saint-delafield/latin-400.css";
import "../style.css";
import "../story.css";
import { type Params } from "@/routes";
import { pageData } from "@/lib/articles";
import { Analytics } from "@vercel/analytics/next";
import { labels } from "@/content";
import { Header } from "@/components/header";

export default async function Layout({
  children,
  params,
}: Params & { children: React.ReactNode }) {
  const { lang, slug, post, translations } = await pageData(
    (await params).path,
  );
  return (
    <html lang={lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script async src="/theme.js" />
      </head>
      <body>
        <a className="skip" href="#main">
          {labels.skip[lang]}
        </a>
        <Header
          translations={post ? translations : undefined}
          lang={lang}
          slug={slug}
          section={post || slug === "/blog" ? "blog" : "projects"}
        />
        <main id="main">{children}</main>
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
