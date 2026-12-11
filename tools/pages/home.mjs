import { img, ARROW, ARROW_SM, SERVICES } from "../lib.mjs";
import { CASES } from "./data.mjs";
import { FAQ } from "./data.mjs";
import { ARTICLES } from "./data.mjs";

export function horizonFigure() {
  // Vergangenheit (Jahresabschlüsse) vs. Zukunft (Szenarien)
  return `<figure class="horizon-figure reveal">
  <svg viewBox="0 0 600 360" role="img" aria-labelledby="hz-t hz-d">
    <title id="hz-t">Vergangenheit und Zukunft eines Unternehmens</title>
    <desc id="hz-d">Links drei Balken für vergangene Jahresabschlüsse, in der Mitte eine Linie für heute, rechts drei auseinanderlaufende Szenariolinien für mögliche Entwicklungen.</desc>
    <defs>
      <linearGradient id="fan" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#B4A38A" stop-opacity=".28"/><stop offset="1" stop-color="#B4A38A" stop-opacity=".04"/></linearGradient>
    </defs>
    <line x1="20" y1="300" x2="590" y2="300" stroke="#101F30" stroke-opacity=".35"/>
    <g fill="#101F30">
      <rect x="62" y="214" width="30" height="86" fill-opacity=".85"/>
      <rect x="132" y="190" width="30" height="110" fill-opacity=".85"/>
      <rect x="202" y="172" width="30" height="128" fill-opacity=".85"/>
    </g>
    <polyline points="77,214 147,190 217,172 300,150" fill="none" stroke="#101F30" stroke-width="1.5"/>
    <circle cx="300" cy="150" r="5" fill="#F6F4EF" stroke="#101F30" stroke-width="1.5"/>
    <line x1="300" y1="40" x2="300" y2="300" stroke="#75664F" stroke-dasharray="3 5"/>
    <path d="M300 150 L580 62 L580 238 Z" fill="url(#fan)"/>
    <path d="M300 150 C 390 128, 480 92, 580 62" fill="none" stroke="#75664F" stroke-width="1.5" stroke-dasharray="6 6"/>
    <path d="M300 150 C 390 140, 480 132, 580 122" fill="none" stroke="#101F30" stroke-width="1.75"/>
    <path d="M300 150 C 390 162, 480 200, 580 238" fill="none" stroke="#75664F" stroke-width="1.5" stroke-dasharray="2 5"/>
    <g font-family="Instrument Sans, Arial, sans-serif" font-size="11" letter-spacing="1.6" fill="#5B6168">
      <text x="62" y="322">J −3</text><text x="132" y="322">J −2</text><text x="202" y="322">J −1</text>
      <text x="300" y="30" text-anchor="middle" fill="#75664F" font-weight="600">HEUTE</text>
      <text x="20" y="352">VERGANGENHEIT · BELEGT</text>
      <text x="590" y="352" text-anchor="end">ZUKUNFT · ZU ENTSCHEIDEN</text>
      <text x="586" y="58" text-anchor="end">Szenario A</text>
      <text x="586" y="116" text-anchor="end" fill="#101F30">Szenario B</text>
      <text x="586" y="258" text-anchor="end">Szenario C</text>
    </g>
  </svg>
  <figcaption class="micro">Schematische Darstellung · Jahresabschlüsse zeigen, was war. Planung zeigt, was möglich ist.</figcaption>
</figure>`;
}

export function approachFigure() {
  return `<div class="approach-figure" data-phase="4">
  <svg viewBox="0 0 400 400" role="img" aria-labelledby="ap-t">
    <title id="ap-t">Schematische Darstellung des Beratungsansatzes in vier Ebenen: Unternehmen verstehen, Grundlage ordnen, vorausdenken, begleiten.</title>
    <g class="ap-l4" fill="none" stroke="#101F30">
      <circle class="ap-draw" cx="200" cy="190" r="165" stroke-width="1" transform="rotate(-90 200 190)"/>
      <g class="ap-fade" stroke="#75664F" stroke-width="1.2">
        <path d="M200 20v10M200 350v10M30 190h10M360 190h10"/>
      </g>
    </g>
    <g class="ap-l3" fill="none" stroke="#75664F" stroke-width="1">
      <path class="ap-draw" d="M150 140 83 73"/><path class="ap-draw" d="M250 140 317 73"/>
      <path class="ap-draw" d="M250 240 317 307"/><path class="ap-draw" d="M150 240 83 307"/>
      <path class="ap-draw" d="M250 190 H 372" stroke-dasharray="0"/>
      <g class="ap-fade"><path d="M362 184l10 6-10 6" stroke="#75664F"/></g>
    </g>
    <g class="ap-l2" fill="none" stroke="#101F30" stroke-width="1">
      <path class="ap-draw" d="M150 140h100v100H150z"/>
      <path class="ap-draw" d="M183.3 140v100M216.6 140v100" stroke-opacity=".35"/>
      <path class="ap-draw" d="M150 173.3h100M150 206.6h100" stroke-opacity=".35"/>
    </g>
    <g class="ap-l1">
      <circle class="ap-draw" cx="200" cy="190" r="22" fill="none" stroke="#101F30" stroke-width="1.2" transform="rotate(-90 200 190)"/>
      <circle class="ap-fade" cx="200" cy="190" r="4" fill="#101F30"/>
    </g>
  </svg>
  <div class="phase-readout" aria-hidden="true"><span data-phase-name>Begleiten</span><strong data-phase-num>04</strong></div>
</div>
<div class="approach-progress" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`;
}

export const PHASES = [
  {
    n: "01",
    name: "Verstehen",
    text: "Wir beginnen mit Ihrem Unternehmen. Ihren Zielen, Ihrer finanziellen Ausgangslage und den Entscheidungen, die vor Ihnen liegen.",
    detail: [
      "Gespräch über Geschäftsmodell, Ziele und anstehende Entscheidungen",
      "Durchsicht der letzten Abschlüsse, Steuerunterlagen und bestehenden Abläufe",
      "Gemeinsame Festlegung, welche Fragen zuerst geklärt werden",
    ],
  },
  {
    n: "02",
    name: "Ordnen",
    text: "Wir schaffen eine nachvollziehbare Grundlage für Ihr Rechnungswesen, Ihre steuerlichen Verpflichtungen und Ihre finanziellen Prozesse.",
    detail: [
      "Kontenplan, Belegfluss und Zuständigkeiten klären",
      "Ein Fristenkalender für Mehrwertsteuer, Löhne, Steuern und Abschluss",
      "Verlässliche Monats- oder Quartalszahlen als Gesprächsgrundlage",
    ],
  },
  {
    n: "03",
    name: "Vorausdenken",
    text: "Wir betrachten nicht nur vergangene Geschäftszahlen, sondern auch bevorstehende Investitionen, Risiken und Entwicklungsmöglichkeiten.",
    detail: [
      "Budget und rollierende Liquiditätsplanung",
      "Steuerliche Auswirkungen geplanter Schritte vor der Umsetzung prüfen",
      "Szenarien für Investitionen, Einstellungen oder eine Nachfolge",
    ],
  },
  {
    n: "04",
    name: "Begleiten",
    text: "Wir bleiben Ihr persönlicher Ansprechpartner und entwickeln die Zusammenarbeit entsprechend den Anforderungen Ihres Unternehmens weiter.",
    detail: [
      "Eine feste Ansprechperson, die Ihr Unternehmen kennt",
      "Finanzbesprechungen im vereinbarten Rhythmus",
      "Anpassung des Mandatsumfangs, wenn sich Ihr Unternehmen verändert",
    ],
  },
];

export const MODELS = [
  {
    key: "basis",
    tier: "Mandatsmodell I",
    name: "Auremont Basis",
    goal: "Finanzielle Ordnung",
    for: "Für Unternehmer, die ihr Rechnungswesen zuverlässig organisiert wissen möchten.",
    items: ["Finanzbuchhaltung", "Jahresabschlüsse", "Mehrwertsteuerabrechnungen", "Lohnadministration", "Koordination relevanter Fristen", "Persönliche Betreuung"],
    result: "Ein geordnetes Rechnungswesen und weniger administrativer Aufwand.",
  },
  {
    key: "perspektive",
    tier: "Mandatsmodell II",
    name: "Auremont Perspektive",
    goal: "Finanzielle Kontrolle",
    for: "Für etablierte KMU, die ihre wirtschaftliche Entwicklung besser verstehen und vorausschauend planen möchten.",
    inherit: "Leistungen aus Auremont Basis",
    items: ["Regelmässige Finanzbesprechungen", "Budgetierung", "Liquiditätsplanung", "Management-Reporting", "Vorausschauende Steuerplanung"],
    result: "Mehr Transparenz über die wirtschaftliche Lage und eine bessere Entscheidungsgrundlage.",
  },
  {
    key: "strategie",
    tier: "Mandatsmodell III",
    name: "Auremont Strategie",
    goal: "Unternehmerischer Weitblick",
    for: "Für Geschäftsführer, die vor wichtigen Investitions-, Wachstums- oder Nachfolgeentscheidungen stehen.",
    inherit: "Leistungen aus Auremont Perspektive",
    items: ["Strategische Finanzberatung", "Externe CFO-Dienstleistungen", "Investitionsplanung", "Finanzierungsbegleitung", "Szenarioanalysen", "Unternehmensentwicklung", "Nachfolgeplanung"],
    result: "Fundierte Entscheidungen mit einem persönlichen finanziellen Sparringspartner.",
  },
];

export function modelsBlock(r, headingTag = "h3") {
  return `<div class="models">
  ${MODELS.map(
    (m, i) => `<article class="model model--${i + 1} reveal reveal-d${i + 1}" aria-labelledby="model-${m.key}">
    <div class="tier"><span>${m.tier}</span><span class="steps" aria-hidden="true">${[0, 1, 2].map((k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("")}</span></div>
    <${headingTag} id="model-${m.key}">${m.name}</${headingTag}>
    <p class="goal">${m.goal}</p>
    <p class="for">${m.for}</p>
    <ul aria-label="Leistungsumfang ${m.name}">
      ${m.inherit ? `<li class="inherit">${m.inherit}</li>` : ""}
      ${m.items.map((it) => `<li>${it}</li>`).join("")}
    </ul>
    <div class="result"><p class="h-sm">Gewünschtes Ergebnis</p><p>${m.result}</p></div>
  </article>`
  ).join("")}
</div>`;
}

export function caseTabs(r) {
  const tabs = CASES.map(
    (c, i) =>
      `<button class="tab" role="tab" id="tab-${c.key}" aria-controls="panel-${c.key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="tnum">Situation 0${i + 1}</span><span class="tname">${c.tab || c.label}</span></button>`
  ).join("");
  const panels = CASES.map(
    (c, i) => `<div class="case" role="tabpanel" id="panel-${c.key}" aria-labelledby="tab-${c.key}" tabindex="0"${i ? " hidden" : ""}>
    <div class="case-media">
      <div class="media">${img(r, c.img, { sizes: "(max-width: 900px) 100vw, 38vw" })}</div>
      <p class="case-flag">Illustratives Beispiel</p>
    </div>
    <div>
      <p class="case-meta"><span>Illustrative Mandatssituation 0${i + 1}</span><span>${c.label}</span><span>${c.sector}</span></p>
      <h3>${c.title}</h3>
      <div class="case-grid">
        <div><p class="h-sm"><span>A</span> Ausgangssituation</p><p>${c.start}</p></div>
        <div><p class="h-sm"><span>B</span> Unternehmerische Fragestellung</p><p>${c.question}</p></div>
        <div><p class="h-sm"><span>C</span> Vorgehensweise</p><p>${c.approach}</p></div>
        <div><p class="h-sm"><span>D</span> Angestrebter Nutzen</p><p>${c.benefit}</p></div>
      </div>
      <p class="micro case-note">Konstruiertes Beispiel zur Veranschaulichung der Arbeitsweise. Kein reales Mandat, keine Resultate.</p>
    </div>
  </div>`
  ).join("");
  return `<div class="tablist" role="tablist" aria-label="Illustrative Mandatssituationen">${tabs}</div>${panels}`;
}

export function liquidityTool() {
  const range = (id, name, label, min, max, step, value, unit) => `<div class="field-range">
      <label for="${id}"><span>${label}</span><output for="${id}" aria-hidden="true"></output></label>
      <input type="range" id="${id}" name="${name}" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}">
    </div>`;
  return `<div class="liq reveal" data-liq>
  <form class="liq-controls" onsubmit="return false" aria-label="Annahmen für das Rechenbeispiel">
    <fieldset>
      <legend>Ausgangslage</legend>
      ${range("liq-cash", "cash", "Liquide Mittel heute", 50000, 3000000, 10000, 600000, "chf")}
      ${range("liq-flow", "flow", "Operativer Mittelzufluss pro Monat", -50000, 200000, 5000, 35000, "chf")}
      ${range("liq-reserve", "reserve", "Gewünschte Mindestliquidität", 0, 1500000, 10000, 250000, "chf")}
    </fieldset>
    <fieldset>
      <legend>Investition</legend>
      ${range("liq-invest", "invest", "Investitionsbetrag", 0, 5000000, 10000, 900000, "chf")}
      ${range("liq-month", "month", "Zeitpunkt der Zahlung", 1, 24, 1, 6, "month")}
    </fieldset>
    <fieldset>
      <legend>Finanzierung</legend>
      ${range("liq-loan", "loanShare", "Fremdfinanzierter Anteil", 0, 100, 5, 30, "pct")}
      ${range("liq-term", "term", "Laufzeit der Finanzierung", 1, 10, 1, 5, "years")}
      ${range("liq-rate", "rate", "Zinssatz pro Jahr", 0, 8, 0.25, 3.5, "pct")}
    </fieldset>
    <button type="button" class="liq-reset" data-liq-reset>Beispielwerte wiederherstellen</button>
  </form>
  <div class="liq-output">
    <dl class="liq-kpis">
      <div class="liq-kpi"><dt>Tiefster Stand</dt><dd data-kpi="low">–</dd></div>
      <div class="liq-kpi"><dt>Erreicht in</dt><dd data-kpi="lowMonth">–</dd></div>
      <div class="liq-kpi"><dt>Abstand zur Reserve</dt><dd data-kpi="gap">–</dd></div>
    </dl>
    <div class="liq-chart">
      <svg viewBox="0 0 760 360" role="img" aria-labelledby="liq-title liq-summary" focusable="false"></svg>
      <p class="sr-only" id="liq-title">Liquiditätsverlauf über 24 Monate</p>
      <p class="sr-only" id="liq-summary" data-summary aria-live="polite"></p>
    </div>
    <div class="liq-legend" aria-hidden="true">
      <span><i></i>Liquidität mit Investition</span>
      <span><i class="base"></i>Ohne Investition</span>
      <span><i class="reserve"></i>Mindestliquidität</span>
    </div>
    <p class="liq-reading" data-reading aria-live="polite"></p>
  </div>
</div>`;
}

export function faqList(items) {
  return `<div class="faq">${items
    .map(
      (f) => `<details>
    <summary><span>${f.q}</span><span class="pm" aria-hidden="true"></span></summary>
    <div class="answer">${f.a}</div>
  </details>`
    )
    .join("")}</div>`;
}

export function home(r) {
  const serviceRows = SERVICES.map(
    (s, i) => `<li><a href="${r}leistungen/${s.slug}/" data-service="${s.slug}" data-label="${s.name}"${i === 0 ? ' class="is-active"' : ""}>
      <span class="num">0${i + 1}</span>
      <span class="name">${s.name}</span>
      <span class="go">${ARROW_SM}</span>
      <span class="desc">${s.teaser}</span>
    </a></li>`
  ).join("");
  const serviceImgs = SERVICES.map((s, i) =>
    img(r, s.img, { sizes: "(max-width: 900px) 0px, 36vw", attrs: `data-service-img="${s.slug}"`, cls: i === 0 ? "is-active" : "", alt: "" })
  ).join("");

  const [lead, ...rest] = ARTICLES;

  return `
<!-- 01 Hero -->
<section class="hero dark" aria-labelledby="hero-title">
  <div class="hero-grid">
    <div class="hero-copy">
      <div>
        <p class="eyebrow">Treuhand &amp; Unternehmensberatung · Zürich</p>
        <h1 class="display" id="hero-title">Wer ein Unternehmen führt, sollte seine Zahlen nicht nur kennen. <span class="line-2">Sondern verstehen.</span></h1>
      </div>
      <div class="hero-bottom">
        <p class="lead">Auremont begleitet Schweizer KMU in finanziellen, steuerlichen und unternehmerischen Fragen. Damit Sie wissen, wo Ihr Unternehmen heute steht – und fundiert entscheiden können, wohin es morgen geht.</p>
        <div class="hero-actions">
          <a class="btn btn--light" href="${r}kontakt/">Erstgespräch vereinbaren ${ARROW}</a>
          <a class="btn btn--ghost" href="#beratungsansatz">Unseren Beratungsansatz entdecken</a>
          <p class="hero-micro">Persönlich. Vertraulich. Unverbindlich.</p>
        </div>
      </div>
    </div>
    <div class="hero-media">
      <div class="media">${img(r, "hero-architektur", { eager: true, sizes: "(max-width: 980px) 100vw, 42vw" })}</div>
      <p class="hero-vline" aria-hidden="true">47° 22′ N · 8° 32′ E</p>
      <div class="hero-plate">
        <p class="claim" aria-label="Klarheit. Vertrauen. Weitblick."><span>Klarheit.</span><span>Vertrauen.</span><span>Weitblick.</span></p>
        <p class="coords" aria-hidden="true"><span>Auremont</span><span>Zürich</span></p>
      </div>
    </div>
  </div>
</section>

<!-- 02 Perspektive -->
<section class="section" aria-labelledby="perspektive-title">
  <div class="wrap">
    <div class="grid">
      <div class="perspective-head reveal">
        <p class="eyebrow">Die Perspektive des Unternehmers</p>
        <h2 class="h-xl" id="perspektive-title"><span class="past">Ein Jahresabschluss erklärt die Vergangenheit.</span> <span class="future"><em class="accent">Ihre Entscheidungen betreffen die Zukunft.</em></span></h2>
      </div>
    </div>
    <div class="grid perspective-body">
      <ol class="questions reveal">
        <li>Wie viel können Sie investieren, ohne Ihre Liquidität zu gefährden?</li>
        <li>Welche steuerlichen Auswirkungen hat Ihr nächster Wachstumsschritt?</li>
        <li>Und wie verändert sich Ihre finanzielle Situation, wenn Sie zusätzliche Mitarbeitende einstellen?</li>
      </ol>
      <div class="perspective-aside">
        ${horizonFigure()}
        <p class="lead reveal">Solche Fragen verdienen mehr als einen Blick auf den letzten Jahresabschluss. Deshalb verbindet Auremont zuverlässiges Rechnungswesen mit vorausschauender finanzieller Beratung.</p>
      </div>
    </div>
  </div>
</section>

<!-- 03 Leistungen -->
<section class="section white" aria-labelledby="leistungen-title">
  <div class="wrap">
    <div class="services-head">
      <div class="reveal">
        <p class="eyebrow">Leistungen</p>
        <h2 class="h-xl" id="leistungen-title">Die richtigen Antworten. <em class="accent">Für die Entscheidungen, die vor Ihnen liegen.</em></h2>
      </div>
      <p class="reveal reveal-d1">Fünf Fachgebiete, eine Ansprechperson. Die Buchhaltung ist bei Auremont nicht das Endprodukt – sondern die Grundlage, auf der Steuerplanung und Beratung aufbauen.</p>
    </div>
    <div class="services-layout">
      <ul class="service-index">${serviceRows}</ul>
      <div class="services-visual" aria-hidden="true">
        <div class="stack">${serviceImgs}</div>
        <p class="label"><span data-service-label>${SERVICES[0].name}</span><span>Auremont</span></p>
      </div>
    </div>
    <p style="margin-top:2.5rem"><a class="text-link" href="${r}leistungen/">Alle Leistungen und Mandatsmodelle im Überblick ${ARROW_SM}</a></p>
  </div>
</section>

<!-- 04 Mandatsmodelle -->
<section class="section dark" id="mandatsmodelle" aria-labelledby="modelle-title">
  <div class="wrap">
    <div class="models-head">
      <div class="reveal">
        <p class="eyebrow">Mandatsmodelle</p>
        <h2 class="h-xl" id="modelle-title">So viel Unterstützung, wie Ihr Unternehmen benötigt.</h2>
      </div>
      <p class="lead reveal reveal-d1">Die Anforderungen an einen Treuhandpartner verändern sich mit Ihrem Unternehmen. Deshalb orientiert sich unsere Zusammenarbeit an Ihrer Ausgangslage und Ihren unternehmerischen Zielen.</p>
    </div>
    ${modelsBlock(r)}
    <div class="models-foot">
      <p class="muted small">Die drei Modelle sind eine Orientierung, kein starres Paket. Der konkrete Leistungsumfang und die Vergütung werden im Rahmen einer individuellen Mandatsvereinbarung festgelegt – transparent und vor Beginn der Zusammenarbeit.</p>
      <div class="btn-row"><a class="btn btn--light" href="${r}kontakt/">Passendes Mandatsmodell besprechen ${ARROW}</a></div>
    </div>
  </div>
</section>

<!-- 05 Beratungsansatz -->
<section class="section approach" id="beratungsansatz" aria-labelledby="ansatz-title">
  <div class="wrap">
    <div class="approach-intro">
      <div class="reveal">
        <p class="eyebrow">Der Auremont-Beratungsansatz</p>
        <h2 class="h-xl" id="ansatz-title">Wir beginnen nicht mit Ihren Belegen. <em class="accent">Wir beginnen mit Ihrem Unternehmen.</em></h2>
      </div>
      <p class="reveal reveal-d1">Vier Phasen, die aufeinander aufbauen. Sie erklären, weshalb eine Zusammenarbeit mit Auremont mehr ist als die Erledigung administrativer Pflichten.</p>
    </div>
    <div class="approach-layout">
      <div class="approach-sticky">${approachFigure()}</div>
      <ol class="phases">
        ${PHASES.map(
          (p, i) => `<li class="phase" data-step="${i + 1}" data-name="${p.name}">
          <span class="pnum" aria-hidden="true">${p.n}</span>
          <div>
            <h3><span class="sr-only">Phase ${p.n}: </span>${p.name}</h3>
            <p class="ptext">${p.text}</p>
            <div class="pdetail"><p class="h-sm">Konkret bedeutet das</p><ul>${p.detail.map((d) => `<li>${d}</li>`).join("")}</ul></div>
          </div>
        </li>`
        ).join("")}
      </ol>
    </div>
  </div>
</section>

<!-- 06 Mandatssituationen -->
<section class="section" aria-labelledby="situationen-title">
  <div class="wrap">
    <div class="cases-head">
      <div class="reveal">
        <p class="eyebrow">Konkrete Mandatssituationen</p>
        <h2 class="h-xl" id="situationen-title">Wenn aus Zahlen Entscheidungen werden.</h2>
      </div>
      <p class="reveal reveal-d1">Drei illustrative Situationen, wie sie in inhabergeführten KMU regelmässig vorkommen. Sie zeigen, wie wir an eine Fragestellung herangehen – nicht, welche Ergebnisse wir versprechen.</p>
    </div>
    ${caseTabs(r)}
    <p style="margin-top:3rem"><a class="text-link" href="${r}mandatsbeispiele/">Alle Mandatsbeispiele ausführlich lesen ${ARROW_SM}</a></p>
  </div>
</section>

<!-- 07 Liquidität -->
<section class="section dark" id="liquiditaet" aria-labelledby="liq-head">
  <div class="wrap">
    <div class="liq-head">
      <div class="reveal">
        <p class="eyebrow">Interaktives Rechenbeispiel</p>
        <h2 class="h-xl" id="liq-head">Was bedeutet Ihre nächste Investition für Ihre Liquidität?</h2>
      </div>
      <p class="reveal reveal-d1">Gewinn und Liquidität sind nicht dasselbe. Verändern Sie die Annahmen und sehen Sie, wie Zeitpunkt, Betrag und Finanzierung einer Investition den Verlauf Ihrer flüssigen Mittel prägen.</p>
    </div>
    ${liquidityTool()}
    <div class="liq-disclaimer">
      <p class="micro">Vereinfachtes Rechenbeispiel mit frei gewählten Beispielwerten – keine individuelle Finanzberatung. Nicht berücksichtigt sind unter anderem Steuern, Abschreibungen, saisonale Schwankungen, Veränderungen im Umlaufvermögen und Finanzierungsbedingungen von Kreditgebern.</p>
      <p class="micro">Ihre Eingaben werden ausschliesslich in Ihrem Browser berechnet. Es werden keine Daten gespeichert oder übermittelt.</p>
    </div>
  </div>
</section>

<!-- 08 Persönliche Betreuung -->
<section class="section" aria-labelledby="betreuung-title">
  <div class="wrap care">
    <div class="care-media reveal">
      <div class="media">${img(r, "beratungsraum", { sizes: "(max-width: 900px) 100vw, 46vw" })}</div>
      <p class="caption"><span>Besprechungsraum · Bildsprache der Marke</span><span>Zürich</span></p>
    </div>
    <div>
      <p class="eyebrow reveal">Persönliche Betreuung</p>
      <h2 class="h-lg reveal" id="betreuung-title">Ihre Unternehmensfinanzen sind persönlich. <em class="accent">Ihre Betreuung sollte es ebenfalls sein.</em></h2>
      <p class="lead reveal" style="margin-top:1.75rem">Eine langfristige Zusammenarbeit beginnt mit gegenseitigem Verständnis. Dazu gehören klare Ansprechpartner, nachvollziehbare Entscheidungen und ein verantwortungsvoller Umgang mit vertraulichen Informationen.</p>
      <dl class="roles reveal">
        <div class="role"><dt><small>Funktion I</small>Unternehmensleitung</dt><dd>Verantwortet die Qualität jedes Mandats, ist bei strategischen Fragen wie Investitionen, Finanzierung oder Nachfolge direkt beteiligt und steht für die Grundsätze der Zusammenarbeit ein.</dd></div>
        <div class="role"><dt><small>Funktion II</small>Mandatsbetreuung</dt><dd>Ihre feste Ansprechperson im Alltag. Kennt Ihre Zahlen, Fristen und Abläufe, koordiniert Buchhaltung, Löhne und Abschluss und bereitet die gemeinsamen Finanzbesprechungen vor.</dd></div>
        <div class="role"><dt><small>Funktion III</small>Steuerberatung</dt><dd>Prüft die steuerlichen Folgen geplanter Entscheidungen, bevor sie umgesetzt werden, und betreut Steuererklärungen sowie den Austausch mit den Steuerbehörden.</dd></div>
      </dl>
      <p class="micro" style="margin-top:1.25rem">Konzeptionelle Darstellung der Funktionen. Auf fiktive Personenprofile, Namen und Qualifikationen wird bewusst verzichtet.</p>
    </div>
  </div>
</section>

<!-- 09 Mandatsaufnahme -->
<section class="section white" aria-labelledby="aufnahme-title">
  <div class="wrap">
    <div class="onboard-head reveal">
      <p class="eyebrow">Mandatsaufnahme</p>
      <h2 class="h-xl" id="aufnahme-title">Der erste Schritt ist ein Gespräch. <em class="accent">Keine Verpflichtung.</em></h2>
    </div>
    <ol class="steps">
      <li class="step reveal"><span class="dot">Schritt 1</span><p>Sie schildern uns Ihre aktuelle Situation und Ihre Ziele.</p></li>
      <li class="step reveal reveal-d1"><span class="dot">Schritt 2</span><p>Wir besprechen, welche Unterstützung für Ihr Unternehmen sinnvoll wäre.</p></li>
      <li class="step reveal reveal-d2"><span class="dot">Schritt 3</span><p>Sie erhalten einen Vorschlag zum Leistungsumfang und zur Zusammenarbeit.</p></li>
    </ol>
    <div class="onboard-foot">
      <p class="muted">Eine Mandatsübernahme erfolgt erst nach gegenseitiger Abstimmung und einer transparenten Vereinbarung. Keine versteckten Verpflichtungen.</p>
      <a class="btn" href="${r}kontakt/">Erstgespräch vereinbaren ${ARROW}</a>
    </div>
  </div>
</section>

<!-- 10 Insights -->
<section class="section" aria-labelledby="insights-title">
  <div class="wrap">
    <div class="insights-head">
      <div class="reveal">
        <p class="eyebrow">Insights</p>
        <h2 class="h-xl" id="insights-title">Wissen, das Ihnen bei Ihren nächsten Entscheidungen hilft.</h2>
      </div>
      <a class="text-link reveal" href="${r}insights/">Alle Beiträge ${ARROW_SM}</a>
    </div>
    <div class="insights">
      <article class="article-card article-card--lead reveal">
        <div class="media">${img(r, lead.img, { sizes: "(max-width: 900px) 100vw, 56vw" })}</div>
        <p class="meta"><span>${lead.category}</span><span>${lead.read} Lesezeit</span></p>
        <h3><a class="cover-link" href="${r}insights/${lead.slug}/">${lead.title}</a></h3>
        <p>${lead.teaser}</p>
      </article>
      <div class="insights-side">
        ${rest
          .map(
            (a) => `<article class="article-card reveal">
          <p class="meta"><span>${a.category}</span><span>${a.read} Lesezeit</span></p>
          <h3><a class="cover-link" href="${r}insights/${a.slug}/">${a.title}</a></h3>
          <p>${a.teaser}</p>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </div>
</section>

<!-- 11 Karriere -->
<section class="career-band" aria-labelledby="karriere-title">
  <div class="media">${img(r, "buero", { sizes: "100vw", alt: "" })}</div>
  <div class="wrap">
    <div class="career-inner on-dark">
      <p class="eyebrow reveal">Karriere</p>
      <h2 class="h-xl reveal" id="karriere-title">Gute Beratung beginnt mit Menschen, die weiterdenken.</h2>
      <p class="lead reveal">Wer Unternehmen wirklich verstehen möchte, braucht mehr als Fachwissen. Es braucht Neugier, Verantwortungsbewusstsein und Interesse an den Menschen hinter den Zahlen.</p>
      <ul class="career-traits reveal" aria-label="Was uns wichtig ist"><li>Neugier</li><li>Verantwortung</li><li>Sorgfalt</li><li>Interesse am Unternehmertum</li></ul>
      <a class="btn btn--light reveal" href="${r}karriere/">Arbeiten bei Auremont ${ARROW}</a>
    </div>
  </div>
</section>

<!-- 12 FAQ -->
<section class="section" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq-layout">
    <div class="faq-aside reveal">
      <p class="eyebrow">Häufige Fragen</p>
      <h2 class="h-lg" id="faq-title">Was Unternehmer vor einem ersten Gespräch wissen möchten.</h2>
      <p class="muted">Ihre Frage ist nicht dabei? Stellen Sie sie im Erstgespräch – oder vorab über das Kontaktformular.</p>
      <p><a class="text-link" href="${r}kontakt/">Zum Kontakt ${ARROW_SM}</a></p>
    </div>
    ${faqList(FAQ)}
  </div>
</section>

<!-- 13 Abschluss -->
<section class="finale" aria-labelledby="finale-title">
  <div class="media">${img(r, "alpen-nebel", { sizes: "100vw", alt: "" })}</div>
  <div class="wrap finale-inner on-dark">
    <p class="eyebrow reveal">Ihr nächster Schritt</p>
    <h2 class="display reveal" id="finale-title">Ihre nächste unternehmerische Entscheidung verdient eine klare finanzielle Grundlage.</h2>
    <div class="finale-body">
      <p class="lead reveal">Lassen Sie uns darüber sprechen, wo Ihr Unternehmen heute steht, welche Entscheidungen bevorstehen und welche Unterstützung sinnvoll sein könnte.</p>
      <div class="reveal reveal-d1">
        <a class="btn btn--light" href="${r}kontakt/">Persönliches Erstgespräch vereinbaren ${ARROW}</a>
        <p class="ps"><b>P.S.</b><i>Sie müssen nicht bereits wissen, welche Treuhandleistungen Sie benötigen. Genau das lässt sich in einem ersten Gespräch klären.</i></p>
      </div>
    </div>
    <p class="finale-claim" aria-hidden="true"><span>Klarheit.</span><span>Vertrauen.</span><span>Weitblick.</span></p>
  </div>
</section>`;
}
