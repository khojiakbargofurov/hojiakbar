import { local, readArticles } from "@/lib/articles";
import { readViews } from "@/lib/views";
import { base } from "@/site.mjs";
import { adminPath, ready, session } from "./session";
import { login, logout } from "./actions";
import { Editor } from "./editor";
import { ArticleList } from "./article-list";

type Query = Promise<{ edit?: string; done?: string; error?: string }>;

export default async function Admin({ searchParams }: { searchParams: Query }) {
  const { edit, done, error } = await searchParams;
  const path = await adminPath();
  const portfolio = path === "/" ? base.origin : "";
  const owner = ready() && (await session()).owner;
  if (!owner)
    return (
      <main className="auth">
        <form action={login} className="panel">
          <a href={portfolio + "/"} className="brand">
            HG<span>.</span>
          </a>
          <h1>Blog boshqaruvi</h1>
          {!ready() ? (
            <p>Bu muhitda admin panel yopiq.</p>
          ) : (
            <>
              <label>
                Kirish kaliti
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  maxLength={128}
                  name="key"
                />
              </label>
              {error && (
                <p role="alert">
                  {error === "session"
                    ? "Sessiya tugadi. Qayta kiring."
                    : "Kirish kaliti xato."}
                </p>
              )}
              <button type="submit">Kirish →</button>
            </>
          )}
        </form>
      </main>
    );
  const { articles } = await readArticles();
  const article = articles.find((post) => post.id === edit);
  if (edit === "new" || article) {
    return (
      <main className="writing">
        <Editor key={edit} article={article} local={local} />
      </main>
    );
  }
  const counts = articles.length ? await readViews().catch(() => null) : null;
  return (
    <main className="workspace">
      <header>
        <a className="brand" href={path}>
          HG<span>.</span>
        </a>
        <a href={portfolio + "/blog"} target="_blank" rel="noreferrer">
          Blogni ochish ↗
        </a>
        <form action={logout}>
          <button className="plain">Chiqish</button>
        </form>
      </header>
      {local && (
        <p className="local-note">
          Lokal rejim · Maqolalar faqat shu kompyuterda saqlanadi.
        </p>
      )}
      <ArticleList
        portfolio={portfolio}
        articles={articles.map(
          ({ id, title, lang, slug, topic, published, updated }) => ({
            id,
            title,
            lang,
            slug,
            topic,
            published,
            date: new Date(updated).toLocaleDateString("uz-UZ", {
              timeZone: "Asia/Tashkent",
            }),
            views: counts ? (counts[id] ?? 0).toLocaleString("uz") : undefined,
          }),
        )}
        done={done}
      />
    </main>
  );
}
