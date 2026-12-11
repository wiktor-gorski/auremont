// Gemeinsame Bausteine für alle Seiten (Layout, Navigation, Footer, Komponenten)

export const SITE = {
  name: "Auremont Treuhand",
  claim: "Klarheit. Vertrauen. Weitblick.",
  peakvio: "https://peakvio.ch",
};

export const SERVICES = [
  {
    slug: "treuhand-rechnungswesen",
    name: "Treuhand und Rechnungswesen",
    short: "Rechnungswesen",
    img: "korridor",
    teaser:
      "Ein geordnetes Rechnungswesen schafft die Grundlage dafür, dass Sie Ihre wirtschaftliche Situation nachvollziehen und sich auf Ihr Kerngeschäft konzentrieren können.",
  },
  {
    slug: "steuern-steuerplanung",
    name: "Steuern und Steuerplanung",
    short: "Steuern",
    img: "lounge",
    teaser: "Verstehen Sie die steuerlichen Auswirkungen Ihrer Entscheidungen, bevor Sie diese treffen.",
  },
  {
    slug: "lohnadministration",
    name: "Lohnadministration",
    short: "Lohn",
    img: "buero-hell",
    teaser: "Entlasten Sie Ihr Unternehmen bei der Lohnverarbeitung und schaffen Sie nachvollziehbare administrative Abläufe.",
  },
  {
    slug: "unternehmensberatung",
    name: "Unternehmensberatung",
    short: "Beratung",
    img: "planung",
    teaser: "Beurteilen Sie Investitionen, Wachstumsmöglichkeiten und Veränderungen auf einer fundierten finanziellen Grundlage.",
  },
  {
    slug: "externe-cfo-dienstleistungen",
    name: "Externe CFO-Dienstleistungen",
    short: "Externer CFO",
    img: "glasfassade",
    teaser: "Erweitern Sie Ihre finanziellen Führungskompetenzen, ohne zwingend eine eigene CFO-Stelle aufzubauen.",
  },
];

export const IMAGES = {
  "hero-architektur": { w: 2000, h: 1333, alt: "Moderne Architektur aus hellem Stein und Glas vor klarem Himmel, im natürlichen Tageslicht" },
  "fassade-weiss": { w: 2000, h: 2830, alt: "Helle, kubisch gegliederte Fassade eines modernen Gebäudes vor blassblauem Himmel" },
  beratungsraum: { w: 2000, h: 1600, alt: "Ruhiger Besprechungsraum mit Holztisch, Stühlen und grossen Fenstern mit Blick über die Stadt" },
  korridor: { w: 2000, h: 1336, alt: "Offener Arbeitsraum mit Glasfront, schwarzen Stahlprofilen und Besprechungstisch im Tageslicht" },
  glasfassade: { w: 2000, h: 1334, alt: "Dunkle Glasfassaden von Bürogebäuden, aus der Froschperspektive fotografiert" },
  "alpen-nebel": { w: 2000, h: 1334, alt: "Walliser Alpengipfel über einem Nebelmeer im Abendlicht" },
  tal: { w: 2000, h: 1334, alt: "Schweizer Bergtal mit Holzhäusern, steilen Felswänden und einem Wasserfall" },
  arbeitstisch: { w: 2000, h: 1312, alt: "Illustratives Konzeptbild: Mehrere Personen besprechen sich an einem Holztisch unter einer Pendelleuchte" },
  planung: { w: 2000, h: 1126, alt: "Hände arbeiten an grossformatigen Plänen auf einem Arbeitstisch" },
  buero: { w: 2000, h: 1126, alt: "Illustratives Konzeptbild: Ein Team arbeitet gemeinsam an einem langen Holztisch vor einer Regalwand" },
  "buero-hell": { w: 2000, h: 1336, alt: "Langer, heller Korridor mit dunkelblauen Wänden, Holzregal und Teeküche" },
  gipfel: { w: 2000, h: 1334, alt: "Person auf einem verschneiten Grat mit Blick auf einen markanten Alpengipfel im Morgenlicht" },
  lounge: { w: 2000, h: 1334, alt: "Heller, ruhiger Raum mit Sesseln, Stehleuchte und Holzeinbauten" },
};

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function img(r, name, opts = {}) {
  const meta = IMAGES[name];
  if (!meta) throw new Error("Bild fehlt: " + name);
  const alt = opts.alt ?? meta.alt;
  const h1000 = Math.round((meta.h / meta.w) * 1000);
  const sizes = opts.sizes || "(max-width: 900px) 100vw, 50vw";
  const loading = opts.eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img src="${r}assets/img/${name}-1000.webp" srcset="${r}assets/img/${name}-1000.webp 1000w, ${r}assets/img/${name}-2000.webp 2000w" sizes="${sizes}" width="1000" height="${h1000}" alt="${esc(alt)}" ${loading} decoding="async"${opts.cls ? ` class="${opts.cls}"` : ""}${opts.attrs ? " " + opts.attrs : ""}>`;
}

export const ARROW = `<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
export const ARROW_SM = `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const CHEVRON = `<svg viewBox="0 0 12 8" aria-hidden="true" focusable="false"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;

export const MARK = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
  <path d="M4.5 31.5 20 8.5l15.5 23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
  <path d="M12.6 31.5 20 20.6l7.4 10.9" fill="none" stroke="#B4A38A" stroke-width="1.5"/>
  <path d="M1.5 31.5h37" fill="none" stroke="currentColor" stroke-width="1.5"/>
</svg>`;

export function brand(r, extraClass = "") {
  return `<a class="brand ${extraClass}" href="${r}" aria-label="Auremont Treuhand – zur Startseite">
  ${MARK}
  <span class="brand-word" aria-hidden="true"><span class="brand-name">Auremont</span><span class="brand-sub">Treuhand · Zürich</span></span>
</a>`;
}

function header(r, current, dark) {
  const item = (href, label, key) =>
    `<li><a class="nav-link" href="${r}${href}"${current === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
  const sub = SERVICES.map(
    (s, i) => `<li><a href="${r}leistungen/${s.slug}/"><span class="num">0${i + 1}</span><span>${s.name}</span></a></li>`
  ).join("");
  return `<header class="site-header${dark ? " site-header--dark" : ""}">
  <div class="wrap header-inner">
    ${brand(r)}
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav"><span class="label">Menü</span><span class="bars" aria-hidden="true"></span></button>
    <nav class="main-nav" id="main-nav" aria-label="Hauptnavigation">
      <ul class="nav-list">
        <li>
          <button class="nav-toggle${current === "leistungen" ? " is-current" : ""}" type="button" aria-expanded="false" aria-controls="submenu-leistungen">Leistungen ${CHEVRON}</button>
          <ul class="submenu" id="submenu-leistungen">
            ${sub}
            <li class="all"><a href="${r}leistungen/"><span class="num">→</span><span>Alle Leistungen und Mandatsmodelle</span></a></li>
          </ul>
        </li>
        ${item("ueber-auremont/", "Über Auremont", "ueber")}
        ${item("mandatsbeispiele/", "Mandatsbeispiele", "beispiele")}
        ${item("insights/", "Insights", "insights")}
        ${item("karriere/", "Karriere", "karriere")}
      </ul>
      <a class="btn header-cta" href="${r}kontakt/">Erstgespräch vereinbaren ${ARROW}</a>
    </nav>
  </div>
</header>`;
}

function conceptBar() {
  return `<aside class="concept-bar" aria-label="Hinweis zum Konzept">
  <div class="wrap">
    <p><span class="concept-tag">Konzept</span>Auremont Treuhand ist ein <strong>fiktives Websitekonzept von Peakvio</strong> und bietet keine tatsächlichen Treuhanddienstleistungen an.</p>
    <a href="${SITE.peakvio}" rel="noopener">peakvio.ch</a>
  </div>
</aside>`;
}

export function peakvioSection() {
  return `<section class="peakvio" aria-labelledby="peakvio-title">
  <div class="wrap peakvio-grid">
    <div>
      <p class="pv-label"><span class="pv-logo">Peakvio</span><span aria-hidden="true">·</span> Hinweis für Treuhandunternehmen</p>
      <h2 id="peakvio-title">So könnte auch Ihre Beratungskompetenz online sichtbar werden.</h2>
      <p>Dieses Konzept zeigt, wie strategisches Webdesign, Verkaufspsychologie und eine klare digitale Positionierung Schweizer Treuhandunternehmen dabei unterstützen können, ihre Kompetenz überzeugend zu vermitteln und passende Mandanten anzusprechen.</p>
      <ul class="pv-points" aria-label="Was dieses Konzept zeigt">
        <li>Klare Positionierung</li><li>Angebotsarchitektur</li><li>Vertrauen ohne erfundene Beweise</li><li>Interaktive Kompetenz</li><li>Conversion-Führung</li><li>SEO-Struktur</li><li>Barrierearme Umsetzung</li>
      </ul>
    </div>
    <div>
      <a class="btn pv-btn" href="${SITE.peakvio}" rel="noopener">Website-Strategie für Ihr Treuhandunternehmen besprechen ${ARROW}</a>
      <p class="small">Dieser Bereich gehört zu Peakvio und ist nicht Teil der fiktiven Marke Auremont.</p>
    </div>
  </div>
</section>`;
}

function footer(r) {
  const svc = SERVICES.map((s) => `<li><a href="${r}leistungen/${s.slug}/">${s.name}</a></li>`).join("");
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        ${brand(r)}
        <p class="footer-claim">Klarheit. Vertrauen. Weitblick.</p>
        <p class="footer-note">Treuhand, Steuern und Unternehmensberatung für etablierte Schweizer KMU – als fiktives Markenkonzept mit konzeptionellem Standort Zürich.</p>
      </div>
      <div class="footer-col">
        <h2>Leistungen</h2>
        <ul>${svc}<li><a href="${r}leistungen/">Mandatsmodelle</a></li></ul>
      </div>
      <div class="footer-col">
        <h2>Auremont</h2>
        <ul>
          <li><a href="${r}ueber-auremont/">Über Auremont</a></li>
          <li><a href="${r}#beratungsansatz">Beratungsansatz</a></li>
          <li><a href="${r}mandatsbeispiele/">Mandatsbeispiele</a></li>
          <li><a href="${r}insights/">Insights</a></li>
          <li><a href="${r}karriere/">Karriere</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>Kontakt</h2>
        <ul>
          <li><a href="${r}kontakt/">Erstgespräch vereinbaren</a></li>
          <li><a href="${r}#faq">Häufige Fragen</a></li>
          <li><a href="${r}impressum/">Impressum</a></li>
          <li><a href="${r}datenschutz/">Datenschutzhinweise</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© <span data-year>2026</span> Auremont Treuhand – fiktives Konzept. Keine tatsächlichen Treuhanddienstleistungen.</p>
      <p>Strategie, Design &amp; Entwicklung by <a href="${SITE.peakvio}" rel="noopener">Peakvio</a></p>
    </div>
  </div>
</footer>`;
}

export function layout({ r, title, description, body, current, darkHeader = true, path = "" }) {
  const fullTitle = title.includes("Auremont") ? title : `${title} | Auremont Treuhand`;
  return `<!DOCTYPE html>
<html lang="de-CH" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>${path === "/" ? `
<meta name="claude:search" content="Mehrseitige Konzeptwebsite für ein fiktives Zürcher Treuhand- und Beratungsunternehmen, entwickelt von Peakvio. Editoriales Design in Navy, Elfenbein und Champagner mit Serifenschrift, Architekturfotografie, Mandatsmodellen, scrollgesteuertem Beratungsansatz und interaktivem Liquiditätsrechner. Corporate Website, Treuhand-Website, Firmenauftritt.">` : ""}
<meta name="description" content="${esc(description)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#101F30">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_CH">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${r}assets/img/hero-architektur-1000.webp">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${r}assets/fonts/newsreader-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/main.css">
<script>document.documentElement.classList.replace("no-js","js");</script>
</head>
<body data-path="${esc(path)}">
<a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
${conceptBar()}
${header(r, current, darkHeader)}
<main id="inhalt">
${body}
</main>
${peakvioSection()}
${footer(r)}
<script src="${r}assets/js/main.js" defer></script>
</body>
</html>
`;
}

// ---------- Wiederverwendbare Komponenten ----------

export function breadcrumb(r, items) {
  const li = items
    .map((it, i) =>
      i === items.length - 1 ? `<li aria-current="page">${it[0]}</li>` : `<li><a href="${r}${it[1]}">${it[0]}</a></li>`
    )
    .join("");
  return `<nav class="breadcrumb" aria-label="Brotkrumen"><ol><li><a href="${r}">Startseite</a></li>${li}</ol></nav>`;
}

export function pageHero(r, { crumbs, eyebrow, h1, lead, image, imageAlt, actions = "" }) {
  return `<section class="page-hero dark${image ? "" : " page-hero--plain"}">
  <div class="page-hero-grid">
    <div class="page-hero-copy">
      ${breadcrumb(r, crumbs)}
      <div>
        <p class="eyebrow">${eyebrow}</p>
        <h1 class="display">${h1}</h1>
      </div>
      <div>
        <p class="lead">${lead}</p>
        ${actions ? `<div class="btn-row" style="margin-top:2rem">${actions}</div>` : ""}
      </div>
    </div>
    ${
      image
        ? `<div class="page-hero-media"><div class="media">${img(r, image, { eager: true, sizes: "(max-width: 900px) 100vw, 42vw", alt: imageAlt })}</div></div>`
        : ""
    }
  </div>
</section>`;
}

export function ctaBand(r, { title, text, button = "Persönliches Erstgespräch vereinbaren", href = "kontakt/", ps }) {
  return `<section class="cta-band dark">
  <div class="wrap cta-band-inner">
    <div>
      <p class="eyebrow">Nächster Schritt</p>
      <h2 class="h-xl">${title}</h2>
    </div>
    <div>
      <p>${text}</p>
      <div class="btn-row" style="margin-top:1.75rem"><a class="btn btn--light" href="${r}${href}">${button} ${ARROW}</a></div>
      ${ps ? `<p class="ps"><b>P.S.</b><i>${ps}</i></p>` : ""}
    </div>
  </div>
</section>`;
}

export function relatedServices(r, exclude) {
  const items = SERVICES.filter((s) => s.slug !== exclude)
    .map((s) => {
      const i = SERVICES.indexOf(s) + 1;
      return `<a href="${r}leistungen/${s.slug}/"><span class="num">0${i}</span><span class="t">${s.name}</span></a>`;
    })
    .join("");
  return `<nav class="related" aria-label="Weitere Leistungen">${items}</nav>`;
}
