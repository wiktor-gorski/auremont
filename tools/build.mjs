// Statischer Seitengenerator für die Auremont-Konzeptwebsite.
// Aufruf: node tools/build.mjs  → schreibt alle HTML-Seiten ins Projektverzeichnis.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { layout, SERVICES } from "./lib.mjs";
import { home } from "./pages/home.mjs";
import { servicePage, servicesOverview } from "./pages/services.mjs";
import { about, cases, insightsIndex, article, career, contact, impressum, privacy, notFound } from "./pages/other.mjs";
import { ARTICLES } from "./pages/data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const pages = [];
const add = (path, current, fn, opts = {}) => pages.push({ path, current, fn, ...opts });

add("", "home", (r) => ({
  title: "Auremont Treuhand – Treuhand und Unternehmensberatung für KMU in Zürich",
  description:
    "Auremont begleitet Schweizer KMU in Rechnungswesen, Steuern und Unternehmensberatung – damit Sie Ihre Zahlen nicht nur kennen, sondern verstehen. Fiktives Konzept von Peakvio.",
  body: home(r),
}));
add("leistungen/", "leistungen", servicesOverview);
SERVICES.forEach((s) => add(`leistungen/${s.slug}/`, "leistungen", (r) => servicePage(r, s.slug)));
add("ueber-auremont/", "ueber", about);
add("mandatsbeispiele/", "beispiele", cases);
add("insights/", "insights", insightsIndex);
ARTICLES.forEach((a) => add(`insights/${a.slug}/`, "insights", (r) => article(r, a), { darkHeader: false }));
add("karriere/", "karriere", career);
add("kontakt/", "kontakt", contact);
add("impressum/", "", impressum);
add("datenschutz/", "", privacy);

for (const p of pages) {
  const depth = p.path.split("/").filter(Boolean).length;
  const r = depth ? "../".repeat(depth) : "./";
  const page = p.fn(r);
  const html = layout({ r, ...page, current: p.current, darkHeader: p.darkHeader !== false, path: "/" + p.path });
  const file = join(ROOT, p.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html.replace(/href="\.\/"/g, 'href="./"'));
}

// 404: Basis-Pfad zur Laufzeit bestimmen, damit Assets auch unter /repo/ funktionieren
{
  const r = "";
  const page = notFound("");
  let html = layout({ r, ...page, current: "", darkHeader: true, path: "/404" });
  html = html.replace(
    "<head>",
    `<head>\n<script>(function(){var p=location.pathname.split("/");var b=/\\.github\\.io$/.test(location.hostname)&&p[1]?"/"+p[1]+"/":"/";document.write('<base href="'+b+'">');})();</script>`
  );
  html = html.replace(/href=""/g, 'href="./"');
  writeFileSync(join(ROOT, "404.html"), html);
}

console.log(`${pages.length + 1} Seiten erzeugt.`);
