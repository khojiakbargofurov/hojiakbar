import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { profile, languages } from "../content.ts";
import { base } from "../site.mjs";

async function uri(file, type) {
  return (
    "data:" + type + ";base64," + (await readFile(file)).toString("base64")
  );
}

const font = await uri(
  "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  "font/woff2",
);
const background = await uri("artwork/preview-background.png", "image/png");
const portrait = await uri("public" + profile.portrait, "image/webp");
const icon = await uri("public/icon.svg", "image/svg+xml");
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  for (const lang of languages) {
    await page.setContent(`<!doctype html><html lang="${lang}"><style>
      @font-face{font-family:Manrope;src:url(${font});font-weight:200 800}
      body{margin:0;position:relative;height:630px;color:#f8fafb;background:#080a0c url(${background}) center/cover;font:600 24px Manrope}
      header{position:absolute;left:68px;top:54px;display:flex;align-items:center;gap:18px;letter-spacing:-.6px}
      h1{position:absolute;left:68px;top:163px;margin:0;font:800 110px/.99 Manrope;letter-spacing:-7px}
      b{color:#77edc4}
      p{position:absolute;left:72px;top:424px;font-size:32px;letter-spacing:-1.1px;font-weight:600;width:530px;margin:0;text-wrap:balance}
      .portrait{position:absolute;left:599px;top:15px;width:615px;clip-path:url(#outline);mask-image:linear-gradient(black 78%,#0008 100%)}
    </style>
    <svg width="0" height="0"><clipPath id="outline" clipPathUnits="objectBoundingBox"><path transform="scale(.00079745)" d="M0 1254V1170Q36 1029 161 951L366 835 413 742 449 731 444 661 431 624Q374 640 351 505Q347 463 378 467Q320 300 414 211Q552 65 729 126Q900 214 869 431L854 474Q909 470 846 609Q840 635 815 635L776 711 770 773 836 860 1029 956Q1180 1033 1201 1254Z"/></clipPath></svg>
    <img class="portrait" src="${portrait}">
    <header><img src="${icon}" width="54">${base.hostname}</header>
    <h1>${profile.firstName}<br>${profile.lastName}<b>.</b></h1><p>${profile.role[lang]}</p></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode()));
    });
    await page.screenshot({
      type: "jpeg",
      quality: 93,
      path: "public/images/share-" + lang + ".jpg",
    });
  }
} finally {
  await browser.close();
}
