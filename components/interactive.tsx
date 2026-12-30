"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { topics, posts, labels, profile, type Language } from "@/content";
import { urlFor } from "@/routes";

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

export function Blog({ lang }: { lang: Language }) {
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
                {p.title[lang]} <ArrowUpRight />
              </h3>
              <p>{p.summary[lang]}</p>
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
