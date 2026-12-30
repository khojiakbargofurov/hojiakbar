import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/mrs-saint-delafield/latin-400.css";
import "../style.css";
import { type Params, route } from "@/routes";
import { labels } from "@/content";
import { Header } from "@/components/header";

export default async function Layout({
  children,
  params,
}: Params & { children: React.ReactNode }) {
  const { lang, slug, post } = route((await params).path);
  return (
    <html lang={lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script async src="/theme.js" />
      </head>
      <body>
        <a className="skip" href="#main">
          {labels.skip[lang]}
        </a>
        <Header lang={lang} slug={slug} section={post ? "blog" : "projects"} />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
