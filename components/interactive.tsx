"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Eye } from "lucide-react";
import {
  topics,
  type PostSummary,
  labels,
  profile,
  type Language,
} from "@/content";
import { urlFor } from "@/routes";
import { attachPointerEffects } from "./effects";

export function HomeSections({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (wrap.current) return attachPointerEffects(wrap.current);
  }, []);
  useEffect(() => {
    const root = wrap.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches || target.matches(":focus-within")) continue;
        target.classList.add("arrived");
      }
    });
    // Leave the initial viewport and deep links untouched. Content is visible
    // by default, including when scripting or motion is disabled.
    root
      .querySelectorAll(
        ".bio, .skills, #projects h2, .project, #activity h2, .timeline li, .certificates, #blog, .contact",
      )
      .forEach((item) => {
        if (item.getBoundingClientRect().top >= window.innerHeight)
          observer.observe(item);
      });
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="wrap"
      ref={wrap}
      onFocusCapture={(event) => {
        event.target.closest(".arrived")?.classList.remove("arrived");
      }}
    >
      {children}
    </div>
  );
}

export function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
    });
    function update() {
      setTime(formatter.format(new Date()));
    }
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <time>{time}</time>;
}

function ViewCount({ lang, count }: { lang: Language; count?: number }) {
  if (count === undefined) return null;
  const number = count.toLocaleString(lang);
  const label = labels.views[lang] + ": " + number;
  return (
    <small className="view-count" role="img" aria-label={label} title={label}>
      <Eye size={16} aria-hidden="true" />
      {number}
    </small>
  );
}

export function ArticleViews({ id, lang }: { id: string; lang: Language }) {
  const [count, setCount] = useState<number>();
  useEffect(() => {
    let active = true;
    function record() {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", record);
      fetch("/api/views", {
        method: "POST",
        headers: { "X-Article-Id": id },
        keepalive: true,
      })
        .then(async (res) => {
          if (!res.ok) return;
          const { views } = await res.json();
          if (active) setCount(views);
        })
        .catch(() => {}); // Reading should still work when the counter is offline.
    }
    // Defer until after React's development-only effect replay.
    const timer = setTimeout(() => {
      document.addEventListener("visibilitychange", record);
      record();
    }, 0);
    return () => {
      active = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", record);
    };
  }, [id]);
  return <ViewCount lang={lang} count={count} />;
}

export function Blog({
  lang,
  posts,
}: {
  lang: Language;
  posts: PostSummary[];
}) {
  const [topic, setTopic] = useState("all");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const results = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!posts.length || !results.current) return;
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/views", { signal: controller.signal });
        if (res.ok) setCounts(await res.json());
      } catch {
        // A failed counter request should not hide the articles.
      }
    }
    // Skip the extra request until the blog section is near the viewport.
    if (!("IntersectionObserver" in window)) {
      void load();
      return () => controller.abort();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void load();
      },
      { rootMargin: "400px" },
    );
    observer.observe(results.current);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, [posts]);
  const list = posts.filter((p) => topic === "all" || p.topic === topic);
  return (
    <>
      <div className="filters">
        {Object.entries({ all: labels.all, ...topics }).map(([id, title]) => (
          <button
            key={id}
            aria-pressed={topic === id}
            onClick={() => setTopic(id)}
          >
            {title[lang]}
          </button>
        ))}
      </div>
      <div ref={results} aria-live="polite" className="results">
        {list.length ? (
          list.map((p) => (
            <Link
              className="card post"
              key={p.slug}
              href={urlFor(lang, "/blog/" + p.slug)}
            >
              <div className="post-meta">
                <span>{topics[p.topic][lang]}</span>
                <ViewCount lang={lang} count={counts[p.id]} />
              </div>
              <h3>
                {p.title} <ArrowUpRight />
              </h3>
              <p>{p.summary}</p>
            </Link>
          ))
        ) : (
          <div className="empty card">
            <BookOpen aria-hidden="true" />
            <p>
              {topic === "all"
                ? labels.empty[lang]
                : topics[topic as keyof typeof topics][lang] +
                  " · " +
                  labels.emptyTopic[lang]}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
