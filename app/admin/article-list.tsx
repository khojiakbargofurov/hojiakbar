"use client";
import { useState } from "react";
import { topics, type Post } from "@/content";
import { urlFor } from "@/routes";

export function ArticleList({
  portfolio,
  articles,
  done,
}: {
  portfolio: string;
  articles: (Pick<
    Post,
    "id" | "title" | "lang" | "slug" | "topic" | "published"
  > & {
    date: string;
    views?: string;
  })[];
  done?: string;
}) {
  const [query, setQuery] = useState("");
  const list = articles.filter((p) =>
    (p.title + " " + p.slug).toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="row title">
        <h1>Maqolalar</h1>
        <a className="primary" href="?edit=new">
          + Yangi maqola
        </a>
      </div>
      {done && (
        <p role="status">
          {done === "publish"
            ? "Maqola chop etildi."
            : done === "draft"
              ? "Qoralama saqlandi."
              : "Maqola o‘chirildi."}
        </p>
      )}
      {articles.length > 0 && (
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Sarlavha yoki manzil bo‘yicha izlash"
          aria-label="Maqolani qidirish"
        />
      )}
      <section className="panel list">
        {!list.length && (
          <p>
            {articles.length
              ? "Hech narsa topilmadi."
              : "Hali maqola yo‘q. Yangi maqola yozib, qoralama sifatida saqlashingiz mumkin."}
          </p>
        )}
        {list.map((p) => (
          <article key={p.id} className="row">
            <div>
              <small>
                {p.lang.toUpperCase()} · {topics[p.topic].uz} · {p.date}
                {p.views !== undefined && ` · ${p.views} ta ko‘rish`}
              </small>
              <h2>
                <a href={"?edit=" + p.id}>{p.title}</a>
              </h2>
              {p.published ? (
                <a
                  href={portfolio + urlFor(p.lang, "/blog/" + p.slug)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chop etilgan ↗
                </a>
              ) : (
                <small>Qoralama</small>
              )}
            </div>
            <a className="plain" href={"?edit=" + p.id}>
              Tahrirlash
            </a>
          </article>
        ))}
      </section>
    </>
  );
}
