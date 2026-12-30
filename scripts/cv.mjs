import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import {
  contacts,
  cv,
  labels,
  languages,
  profile,
  projects,
} from "../content.ts";

const styles = await readFile(new URL("cv.css", import.meta.url), "utf8");
function render(lang) {
  const txt = (v) =>
    String(typeof v === "string" ? v : v[lang])
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  const link = (url, label) => {
    if (!url) return txt(label);
    if (!/^(https:\/\/|mailto:)/.test(url)) throw Error("Invalid CV link");
    return `<a href="${txt(url)}">${txt(label)}</a>`;
  };
  const heading = (label) => `<h2>${txt(label)}</h2>`;
  const line = (title, info, date) =>
    `<div class="line"><div><b>${title}</b> <span>${info}</span></div>${date ? `<time>${txt(date)}</time>` : ""}</div>`;
  const experience = (
    item,
  ) => `<article>${line(txt(item.title), txt(item.detail), item.date)}
    ${item.description ? `<p>${txt(item.description)}</p>` : ""}</article>`;
  function projectRow(entry) {
    const project = entry.slug
      ? projects.find((p) => p.slug === entry.slug)
      : entry;
    if (!project) throw Error("Missing project: " + entry.slug);
    const url = project.website ?? project.demo ?? project.url;
    return `<article>${line(link(url, project.name), project.tags.map(txt).join(" · "), entry.date)}
      <p>${txt(entry.description ?? project.summary)}</p></article>`;
  }
  const list = (items) =>
    `<ul>${items.map((s) => `<li>${txt(s)}</li>`).join("")}</ul>`;
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8">
    <title>${txt(cv.name)} — ${lang === "de" ? "Lebenslauf" : "CV"}</title>
    <style>${styles}</style></head>
    <body><main>
    <header><div><h1>${txt(cv.name)}<i>.</i></h1><p>${txt(cv.role)}</p></div>
      <aside>${txt(profile.location)}<br>${link(cv.website, new URL(cv.website).hostname)}</aside></header>
    <nav>
      ${contacts.Email ? link("mailto:" + contacts.Email, contacts.Email) : ""}
      ${["LinkedIn", "GitHub", "Telegram"]
        .filter((k) => contacts[k])
        .map((k) => link(contacts[k], k))
        .join("")}
    </nav>
    <section>${heading(cv.workTitle)}${cv.jobs.map(experience).join("")}</section>
    <section class="projects">${heading(cv.projectsTitle)}
      ${cv.projects.map(projectRow).join("")}
    </section>
    <section class="education">${heading(cv.educationTitle)}${cv.education.map(experience).join("")}</section>
    <section>${heading(labels.skills)}
      ${cv.skillGroups.map((g) => `<div class="skill"><b>${txt(g.title)}</b><div>${txt(g.items)}</div></div>`).join("")}
    </section>
    <footer><section>${heading(cv.languagesTitle)}${list(cv.languages)}</section>
      <section>${heading(labels.certificates)}${list(cv.credentials)}</section></footer>
    </main></body></html>`;
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print" });
  const outputs = [];
  for (const lang of languages) {
    await page.setContent(render(lang));
    const size = await page.evaluate(async () => {
      await document.fonts.ready;
      const main = document.querySelector("main");
      return { height: main.scrollHeight, width: main.scrollWidth };
    });
    if (size.height > 1121 || size.width > 794)
      throw Error(
        `${lang}: content exceeds A4 (${size.width} × ${size.height}px)`,
      );
    const pdf = await page.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    outputs.push(["public" + cv.file[lang], pdf]);
  }
  await mkdir("public/cv", { recursive: true });
  for (const [file, pdf] of outputs) {
    await writeFile(file, pdf);
    console.log(file, pdf.length);
  }
} finally {
  await browser.close();
}
