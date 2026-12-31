"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { topics, type PostSummary, labels, profile, type Language } from "@/content";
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

export function Blog({ lang, posts }: { lang: Language; posts: PostSummary[] }) {
  const [topic, setTopic] = useState("all");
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
      <div aria-live="polite" className="results">
        {list.length ? (
          list.map((p) => (
            <Link
              className="card post"
              key={p.slug}
              href={urlFor(lang, "/blog/" + p.slug)}
            >
              <span>{topics[p.topic][lang]}</span>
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
