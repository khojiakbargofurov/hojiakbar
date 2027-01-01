import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  MapPin,
  Mail,
  CodeXml,
  Layers,
  Cpu,
  Terminal,
  Clock3,
  Award,
} from "lucide-react";
import {
  labels,
  nav,
  profile,
  contacts,
  cv,
  skills,
  projects,
  timeline,
  certificates,
  topics,
  type Project,
  type Language,
  type Post,
  type PostSummary,
  type Text,
} from "@/content";
import { urlFor } from "@/routes";
import { storyContent } from "@/lib/story";
import { Story } from "./story";
import { ArticleViews, Blog, Clock, HomeSections } from "./interactive";
import { Portrait } from "./portrait";
import { Logo } from "./header";

type Props = { lang: Language };
const skillIcons = [CodeXml, Layers, Terminal, Cpu];
function Tags({ items, lang }: Props & { items: (Text | string)[] }) {
  return (
    <ul className="tags">
      {items.map((s, i) => (
        <li key={i}>{typeof s === "string" ? s : s[lang]}</li>
      ))}
    </ul>
  );
}
function Hero({ lang }: Props) {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="stage">
          <div className="copy">
            <div className="status">
              <i />
              {profile.availability[lang]}
            </div>
            <h1>
              <span>{profile.firstName}</span>
              <br />
              <span>
                {profile.lastName}
                <em>.</em>
              </span>
            </h1>
            <p className="slogan">
              {profile.headline.map((word, i) => (
                <span key={i}>{word[lang]} </span>
              ))}
            </p>
            <p className="lead">{profile.intro[lang]}</p>
            <div className="buttons">
              <a className="pill solid" href="#projects">
                {labels.projects[lang]}
                <ArrowUpRight size={20} />
              </a>
              <a className="pill" href="#contact">
                <Mail size={18} />
                {labels.contact[lang]}
              </a>
            </div>
          </div>
          <Portrait lang={lang} />
        </div>
        <div className="meta">
          <a href="#about">
            <span className="down">
              <ArrowDown size={16} />
            </span>
            {labels.scroll[lang]}
          </a>
          <div className="place">
            <MapPin size={16} />
            {profile.location[lang]}
            <b />
            <Clock3 size={15} />
            <Clock />
          </div>
        </div>
      </div>
    </section>
  );
}
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2>
      {children}
      <em>.</em>
    </h2>
  );
}
function Preview({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <div className="preview">
      <Image
        width={764}
        height={508}
        src={project.image}
        alt=""
        preload={large}
        sizes="(max-width: 670px) 100vw, (max-width: 1000px) 50vw, 610px"
      />
    </div>
  );
}
export function Home({ lang, posts }: Props & { posts: PostSummary[] }) {
  return (
    <>
      <Hero lang={lang} />
      <HomeSections>
        <section className="block bento" id="about">
          <div className="bio">
            <Heading>{nav.about[lang]}</Heading>
            {profile.about.map((p, i) => (
              <p key={i}>{p[lang]}</p>
            ))}
            <a className="pill cv" href={cv.file[lang]} download>
              <Download size={18} aria-hidden="true" />
              {cv.download[lang]}
              <span>PDF</span>
            </a>
          </div>
          <div className="skills card">
            <h3>{labels.skills[lang]}</h3>
            {skills.map(({ title, items }, i) => {
              const Icon = skillIcons[i % skillIcons.length];
              return (
                <div className="skill" key={i}>
                  <Icon size={22} />
                  <div>
                    <h4>{title[lang]}</h4>
                    <Tags items={items} lang={lang} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="block" id="projects">
          <Heading>{labels.projects[lang]}</Heading>
          <div className="projects">
            {projects.map((p) => (
              <Link
                href={urlFor(lang, "/projects/" + p.slug)}
                className="project card"
                key={p.slug}
              >
                <Preview project={p} />
                <div className="details">
                  <h3>
                    {p.name}
                    <ArrowUpRight />
                  </h3>
                  <p>{p.summary[lang]}</p>
                  <Tags items={p.tags} lang={lang} />
                  {p.status && <span className="state">{p.status[lang]}</span>}
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="block bento" id="activity">
          <Heading>{labels.activity[lang]}</Heading>
          <ol className="timeline">
            {timeline.map(({ title, detail, date, description }, i) => (
              <li key={i}>
                {date && (
                  <small>{typeof date === "string" ? date : date[lang]}</small>
                )}
                <h3>{title[lang]}</h3>
                {detail && <p>{detail[lang]}</p>}
                {description && <p>{description[lang]}</p>}
              </li>
            ))}
          </ol>
          {certificates.length > 0 && (
            <div className="certificates card">
              <h3>{labels.certificates[lang]}</h3>
              <ul>
                {certificates.map(({ title, issuer, date }) => (
                  <li key={typeof title === "string" ? title : title.uz}>
                    <Award size={23} aria-hidden="true" />
                    <div>
                      <h4>{typeof title === "string" ? title : title[lang]}</h4>
                      {issuer && <p>{issuer}</p>}
                      {date && <small>{date[lang]}</small>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
        <section id="blog" className="block">
          <Heading>{nav.blog[lang]}</Heading>
          <Blog lang={lang} posts={posts} />
        </section>
        <section className="block contact" id="contact">
          <Heading>{profile.invitation[lang]}</Heading>
          <p>{profile.contact[lang]}</p>
          {Object.values(contacts).some(Boolean) ? (
            <div className="buttons">
              {Object.entries(contacts)
                .filter(([, value]) => value)
                .map(([type, value]) => (
                  <a
                    key={type}
                    className="pill"
                    href={type === "Email" ? "mailto:" + value : value}
                    target={type === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    {type === "Email" ? labels.email[lang] : type}
                    {type === "Email" ? (
                      <Mail size={18} />
                    ) : (
                      <ArrowUpRight size={18} />
                    )}
                  </a>
                ))}
            </div>
          ) : (
            <p className="notice">{labels.emptyContact[lang]}</p>
          )}
        </section>
      </HomeSections>
    </>
  );
}
export function Footer({ lang }: Props) {
  return (
    <footer className="wrap">
      <a href={urlFor(lang) + "#home"} aria-label={nav.home[lang]}>
        <Logo />
      </a>
      <span>
        © {profile.firstName} {profile.lastName}
      </span>
      <a href="#main">
        {labels.top[lang]} <ArrowUp size={17} />
      </a>
    </footer>
  );
}
export function CaseStudy({ lang, project: p }: Props & { project: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap study">
      <Link className="back" href={urlFor(lang) + "#projects"}>
        <ArrowLeft size={18} />
        {nav.projects[lang]}
      </Link>
      <div className="bento">
        <div>
          {p.status && (
            <div className="status">
              <i />
              {p.status[lang]}
            </div>
          )}
          <h1>
            {p.name}
            <em>.</em>
          </h1>
          <p>{p.summary[lang]}</p>
          <h4>{labels.tags[lang]}</h4>
          <Tags items={p.tags} lang={lang} />
          {(p.website || p.demo) && (
            <a
              className="pill solid"
              target="_blank"
              rel="noopener noreferrer"
              href={p.website || p.demo}
            >
              {p.website ? labels.website[lang] : labels.demo[lang]}
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        <Preview project={p} large />
      </div>
      <div className="bento block">
        <div>
          <h3>{labels.goal[lang]}</h3>
          <p>{p.goal[lang]}</p>
        </div>
        <div>
          <h3>{labels.example[lang]}</h3>
          <p>{p.example[lang]}</p>
        </div>
      </div>
      <Link className="next" href={urlFor(lang, "/projects/" + next.slug)}>
        {labels.next[lang]}
        <strong>
          {next.name} <ArrowRight />
        </strong>
      </Link>
    </article>
  );
}
export function Article({ lang, post }: Props & { post: Post }) {
  return (
    <article className="wrap study article">
      <Link className="back" href={urlFor(lang, "/blog")}>
        <ArrowLeft size={18} />
        Blog
      </Link>
      <div className="post-meta">
        <span>{topics[post.topic][lang]}</span>
        <ArticleViews key={post.id} id={post.id} lang={lang} />
      </div>
      <h1>{post.title}</h1>
      <Story doc={storyContent(post)} />
    </article>
  );
}
