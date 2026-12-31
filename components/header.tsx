"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import {
  labels,
  nav,
  profile,
  languages,
  languageSettings,
  type Language,
} from "@/content";
import { urlFor } from "@/routes";
import { changeTheme } from "./effects";

export function Logo() {
  return (
    <svg
      aria-hidden="true"
      className="logo"
      viewBox="0 0 72 38"
      fill="currentColor"
    >
      <path d="M7 3h8.5L13 15.3h12.2L27.8 3h8.5l-6.8 32H21l2.8-13H11.5L8.7 35H.2z" />
      <path d="M64.6 12.7h-8.2c-.7-2.3-2.7-3.5-5.6-3.5-5.4 0-9.3 5.4-9.9 11.7-.5 5.5 2.1 8.1 6.4 8.1 3.6 0 6.1-1.9 7.3-5.1h-7.4l1.3-6.1h15.6C62.2 29.4 56.5 36 46.1 36c-9.6 0-14.7-6.3-13.5-16.1C33.9 9.5 41.1 2 51.6 2c8.4 0 12.7 3.9 13 10.7Z" />
      <circle cx="67" cy="31.3" r="4.3" fill="var(--accent)" />
    </svg>
  );
}
export function Header({
  lang,
  slug,
  section,
  translations,
}: {
  lang: Language;
  slug: string;
  section: string;
  translations?: Language[];
}) {
  const [popup, setPopup] = useState<"lang" | "nav" | null>(null);
  const [active, setActive] = useState(slug ? section : "home");
  const [hash, setHash] = useState("");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const language = useRef<HTMLButtonElement>(null);
  // The localized root layout can remount during client-side navigation.
  useLayoutEffect(() => {
    try {
      const theme = localStorage.getItem("theme");
      if (theme === "light" || theme === "dark") {
        document.documentElement.dataset.theme = theme;
      }
    } catch {}
  }, [slug, lang]);
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setPopup(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && popup) {
        (popup === "lang" ? language : menu).current?.focus();
        setPopup(null);
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [popup]);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function scroll() {
      if (slug) return;
      const current = sections
        .filter(
          (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.34,
        )
        .pop();
      setActive(
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 4
          ? "contact"
          : current?.id || "home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [slug]);
  function toggleTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  }
  const home = slug ? urlFor(lang) : "";
  return (
    <header ref={header}>
      <div className="wrap headerRow">
        <a
          className="brand"
          href={home + "#home"}
          aria-label={profile.firstName + " " + profile.lastName}
          onClick={() => setPopup(null)}
        >
          <Logo />
        </a>
        <div className="controls">
          <div className="languages">
            <button
              ref={language}
              className="lang"
              aria-label={lang.toUpperCase() + " · " + labels.language[lang]}
              aria-expanded={popup === "lang"}
              onClick={() => {
                setHash(location.hash);
                setPopup(popup === "lang" ? null : "lang");
              }}
            >
              {lang.toUpperCase()}
              <ChevronDown size={15} />
            </button>
            {popup === "lang" && (
              <div className="options">
                {languages.map((l) => (
                  <a
                    key={l}
                    lang={l}
                    href={translations && !translations.includes(l) ? urlFor(l, "/blog") : urlFor(l, slug) + hash}
                    onClick={() => setPopup(null)}
                  >
                    {languageSettings[l].name}
                    {l === lang && <Check size={15} />}
                  </a>
                ))}
              </div>
            )}
          </div>
          <button
            className="icon theme"
            aria-label={labels.theme[lang]}
            onClick={(event) => {
              changeTheme(event.currentTarget, toggleTheme);
              setPopup(null);
            }}
          >
            <Sun size={21} />
            <Moon size={20} />
          </button>
          <a
            href={home + "#contact"}
            className="pill small"
            onClick={() => setPopup(null)}
          >
            {labels.contact[lang]}
            <ArrowUpRight size={17} />
          </a>
          <button
            ref={menu}
            className="icon menu"
            aria-label={labels.menu[lang]}
            aria-expanded={popup === "nav"}
            aria-controls="nav"
            onClick={() => setPopup(popup === "nav" ? null : "nav")}
          >
            {popup === "nav" ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="nav" className={popup === "nav" ? "show" : ""}>
          {Object.entries(nav).map(([id, value]) => (
            <a
              key={id}
              href={home + "#" + id}
              onClick={() => setPopup(null)}
              aria-current={active === id ? "location" : undefined}
            >
              {value[lang]}
            </a>
          ))}
          <a
            href={home + "#contact"}
            className="mobileLink"
            onClick={() => setPopup(null)}
          >
            {labels.contact[lang]}
            <ArrowUpRight size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
