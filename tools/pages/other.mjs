import { ARROW, ARROW_SM, img, pageHero, ctaBand, breadcrumb, SITE } from "../lib.mjs";
import { CASES, ARTICLES, waterfall } from "./data.mjs";
import { PHASES } from "./home.mjs";

const PS = "Sie müssen nicht bereits wissen, welche Treuhandleistungen Sie benötigen. Genau das lässt sich in einem ersten Gespräch klären.";

/* ---------- Über Auremont ---------- */
export function about(r) {
  const body = `
${pageHero(r, {
  crumbs: [["Über Auremont"]],
  eyebrow: "Über Auremont",
  h1: `Ein Treuhandpartner, der <em class="accent">mitdenkt.</em>`,
  lead: "Auremont versteht sich nicht als Buchhaltungsbüro, sondern als langfristiger finanzieller und unternehmerischer Partner etablierter Schweizer KMU. Für Inhaber und Geschäftsführer, die Verantwortung für Mitarbeitende, Investitionen und die Zukunft ihres Unternehmens tragen.",
  image: "fassade-weiss",
  imageAlt: "Helle, präzise gegliederte Fassade – Sinnbild für Ordnung und Klarheit",
})}

<section class="section" aria-labelledby="haltung-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Haltung</p>
      <h2 class="h-lg" id="haltung-title">Weshalb es Auremont gibt.</h2>
    </div>
    <div class="prose reveal">
      <p class="lead" style="margin-bottom:1.5rem">Viele Unternehmer erhalten von ihrem Treuhandpartner einmal im Jahr einen Abschluss – korrekt, aber spät, und ohne Antwort auf die Fragen, die sie wirklich beschäftigen.</p>
      <p>Wie profitabel ist mein Unternehmen tatsächlich? Welche Investitionen kann ich mir leisten? Wie entwickelt sich meine Liquidität? Welche steuerlichen Konsequenzen haben meine Entscheidungen? Wie kann ich wachsen, ohne die finanzielle Kontrolle zu verlieren?</p>
      <p>Auremont verbindet laufendes Rechnungswesen, vorausschauende Steuerplanung und persönliche Unternehmensberatung in einer kontinuierlichen Zusammenarbeit. Weil wir Ihre Zahlen selbst führen, kennen wir sie. Und weil wir sie kennen, können wir mit Ihnen über die Zukunft sprechen – nicht nur über das vergangene Jahr.</p>
      <p>Der Name verbindet zwei Bilder: <em>aurum</em>, das Beständige und Wertvolle, und <em>mont</em>, den Berg als Ort des Überblicks. Klarheit, Vertrauen und Weitblick sind deshalb nicht unser Slogan, sondern unser Massstab.</p>
    </div>
  </div>
</section>

<section class="image-band" aria-hidden="true">
  <div class="media">${img(r, "tal", { sizes: "100vw", alt: "" })}</div>
</section>

<section class="section dark" aria-labelledby="grundsaetze-title">
  <div class="wrap">
    <div class="models-head" style="margin-bottom:clamp(2.5rem,5vw,4rem)">
      <div class="reveal">
        <p class="eyebrow">Grundsätze</p>
        <h2 class="h-xl" id="grundsaetze-title">Woran Sie uns messen können.</h2>
      </div>
      <p class="lead reveal">Vier Grundsätze, die jede Zusammenarbeit mit Auremont prägen – überprüfbar im Alltag, nicht nur auf dieser Seite.</p>
    </div>
    <ol class="principles">
      <li class="reveal"><h3>Verständlichkeit vor Fachsprache</h3><p>Sie sollen jede Zahl, jede Empfehlung und jede Rechnung nachvollziehen können. Wenn etwas unklar ist, liegt es an unserer Erklärung.</p></li>
      <li class="reveal"><h3>Vorausschau vor Rückschau</h3><p>Abschlüsse sind Pflicht. Planung ist Führung. Wir richten den Blick bewusst auf die Entscheidungen, die vor Ihnen liegen.</p></li>
      <li class="reveal"><h3>Kontinuität vor Wechsel</h3><p>Sie haben eine feste Ansprechperson, die Ihr Unternehmen kennt. Wissen über Ihr Unternehmen soll nicht bei jeder Anfrage neu aufgebaut werden müssen.</p></li>
      <li class="reveal"><h3>Offenheit vor Verkauf</h3><p>Wir empfehlen nur Leistungen, die für Ihr Unternehmen sinnvoll sind. Und wir sagen es, wenn ein anderer Partner besser zu Ihrer Situation passt.</p></li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="nicht-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Abgrenzung</p>
      <h2 class="h-lg" id="nicht-title">Was Auremont bewusst nicht ist.</h2>
    </div>
    <div class="reveal">
      <ul class="notdo">
        <li>Kein Anbieter standardisierter Steuererklärungen zum tiefsten Preis.</li>
        <li>Kein anonymes Buchhaltungsbüro, in dem Ihre Belege von wechselnden Personen bearbeitet werden.</li>
        <li>Kein Berater, der Empfehlungen ausspricht, ohne Ihre Zahlen zu kennen.</li>
        <li>Kein Partner, der Garantien für steuerliche oder wirtschaftliche Ergebnisse abgibt.</li>
      </ul>
      <p class="lead" style="margin-top:2rem">Stattdessen: ein persönlicher Partner für Unternehmer, die ihre Zahlen nicht nur kennen, sondern verstehen möchten.</p>
    </div>
  </div>
</section>

<section class="section white" aria-labelledby="org-title">
  <div class="wrap care">
    <div class="care-media reveal">
      <div class="media">${img(r, "beratungsraum", { sizes: "(max-width: 900px) 100vw, 46vw" })}</div>
    </div>
    <div>
      <p class="eyebrow reveal">Organisation</p>
      <h2 class="h-lg reveal" id="org-title">Drei Funktionen. <em class="accent">Klare Verantwortung.</em></h2>
      <dl class="roles reveal">
        <div class="role"><dt><small>Funktion I</small>Unternehmensleitung</dt><dd>Verantwortet Qualität und Grundsätze der Zusammenarbeit und ist bei strategischen Mandaten direkt beteiligt.</dd></div>
        <div class="role"><dt><small>Funktion II</small>Mandatsbetreuung</dt><dd>Ihre feste Ansprechperson. Koordiniert Rechnungswesen, Löhne, Fristen und Finanzbesprechungen.</dd></div>
        <div class="role"><dt><small>Funktion III</small>Steuerberatung</dt><dd>Prüft steuerliche Folgen geplanter Entscheidungen und betreut Steuererklärungen und Veranlagungen.</dd></div>
      </dl>
      <p class="micro" style="margin-top:1.25rem">Konzeptionelle Darstellung. Auf erfundene Personen, Biografien und Qualifikationen wird bewusst verzichtet.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ansatz-kurz-title">
  <div class="wrap">
    <div class="services-head">
      <div class="reveal">
        <p class="eyebrow">Beratungsansatz</p>
        <h2 class="h-xl" id="ansatz-kurz-title">Vier Phasen, die aufeinander aufbauen.</h2>
      </div>
      <p class="reveal"><a class="text-link" href="${r}#beratungsansatz">Ausführlich auf der Startseite ${ARROW_SM}</a></p>
    </div>
    <ul class="ledger">
      ${PHASES.map((p) => `<li class="reveal"><h3><span class="accent">${p.n}</span>&nbsp; ${p.name}</h3><p>${p.text}</p></li>`).join("")}
    </ul>
  </div>
</section>

${ctaBand(r, {
  title: `Lernen Sie uns kennen – <em class="accent">im persönlichen Gespräch.</em>`,
  text: "Ein Erstgespräch ist der beste Weg, um herauszufinden, ob Auremont zu Ihrem Unternehmen passt.",
  ps: PS,
})}`;
  return {
    title: "Über Auremont: Treuhand und Beratung für Schweizer KMU",
    description: "Auremont versteht sich als langfristiger finanzieller und unternehmerischer Partner etablierter Schweizer KMU. Haltung, Grundsätze und Arbeitsweise im Überblick.",
    body,
  };
}

/* ---------- Mandatsbeispiele ---------- */
export function cases(r) {
  const list = CASES.map(
    (c, i) => `<article class="section${i % 2 ? " white" : ""}" id="${c.key}" aria-labelledby="case-${c.key}-title">
  <div class="wrap">
    <div class="case" style="padding-top:0">
      <div class="case-media reveal">
        <div class="media">${img(r, c.img, { sizes: "(max-width: 900px) 100vw, 38vw" })}</div>
        <p class="case-flag">Illustratives Beispiel</p>
      </div>
      <div>
        <p class="case-meta"><span>Illustrative Mandatssituation 0${i + 1}</span><span>${c.label}</span><span>${c.sector}</span></p>
        <h2 class="h-lg" id="case-${c.key}-title" style="margin-bottom:2rem">${c.title}</h2>
        <div class="case-grid reveal">
          <div><h3 class="h-sm"><span>A</span> Ausgangssituation</h3><p>${c.start}</p></div>
          <div><h3 class="h-sm"><span>B</span> Unternehmerische Fragestellung</h3><p>${c.question}</p></div>
          <div><h3 class="h-sm"><span>C</span> Vorgehensweise</h3><p>${c.approach}</p></div>
          <div><h3 class="h-sm"><span>D</span> Angestrebter Nutzen</h3><p>${c.benefit}</p></div>
        </div>
        <div class="split--even split reveal" style="margin-top:2.5rem;gap:2rem">
          <div><h3 class="h-sm" style="margin-bottom:.8rem">Fragen, die wir stellen würden</h3><ul class="notdo">${c.asks.map((a) => `<li>${a}</li>`).join("")}</ul></div>
          <div><h3 class="h-sm" style="margin-bottom:.8rem">Hilfreiche Unterlagen</h3><ul class="notdo">${c.docs.map((a) => `<li>${a}</li>`).join("")}</ul></div>
        </div>
        <p class="micro" style="margin-top:2rem">Passendes Mandatsmodell: <strong>${c.model}</strong> · Konstruiertes Beispiel zur Veranschaulichung. Kein reales Mandat, keine Resultate.</p>
      </div>
    </div>
  </div>
</article>`
  ).join("");
  const body = `
${pageHero(r, {
  crumbs: [["Mandatsbeispiele"]],
  eyebrow: "Illustrative Mandatssituationen",
  h1: `Wenn aus Zahlen <em class="accent">Entscheidungen</em> werden.`,
  lead: "Drei konstruierte, aber realitätsnahe Situationen aus dem Alltag inhabergeführter KMU. Sie zeigen, wie Auremont an unternehmerische Fragestellungen herangeht – welche Fragen wir stellen, wie wir vorgehen und welchen Nutzen eine Zusammenarbeit anstrebt.",
  image: "glasfassade",
  imageAlt: "Glasfassaden von Bürogebäuden aus der Froschperspektive",
  actions: CASES.map((c) => `<a class="btn btn--ghost" href="#${c.key}">${c.label}</a>`).join(""),
})}
<section class="section--tight white" aria-label="Hinweis">
  <div class="wrap"><p class="serif-quote" style="max-width:46rem">Alle Beispiele sind ausdrücklich illustrativ. Sie beschreiben keine abgeschlossenen Kundenmandate und enthalten keine erfundenen Ergebnisse.</p></div>
</section>
${list}
${ctaBand(r, {
  title: `Erkennen Sie Ihre Situation wieder? <em class="accent">Lassen Sie uns darüber sprechen.</em>`,
  text: "Jede Ausgangslage ist anders. Im Erstgespräch klären wir, welche Fragen für Ihr Unternehmen im Vordergrund stehen.",
  ps: PS,
})}`;
  return {
    title: "Mandatsbeispiele: Wachstum, Investition und Unternehmensnachfolge",
    description: "Illustrative Mandatssituationen zu Wachstum, Investition und Unternehmensnachfolge: wie Auremont unternehmerische Fragestellungen in Schweizer KMU angeht.",
    body,
  };
}

/* ---------- Insights ---------- */
export function insightsIndex(r) {
  const cards = ARTICLES.map(
    (a, i) => `<article class="article-card reveal${i ? " reveal-d" + i : ""}">
    <div class="media">${img(r, a.img, { sizes: "(max-width: 900px) 100vw, 33vw" })}</div>
    <p class="meta"><span>${a.category}</span><span>${a.read} Lesezeit</span></p>
    <h2 class="h-md" style="margin-bottom:.8rem"><a class="cover-link" href="${r}insights/${a.slug}/">${a.title}</a></h2>
    <p>${a.teaser}</p>
  </article>`
  ).join("");
  const body = `
${pageHero(r, {
  crumbs: [["Insights"]],
  eyebrow: "Insights",
  h1: `Wissen, das Ihnen bei Ihren nächsten <em class="accent">Entscheidungen</em> hilft.`,
  lead: "Fachbeiträge für Geschäftsführer und Inhaber von KMU – verständlich, sorgfältig und ohne Versprechen, die sich nicht halten lassen.",
})}
<section class="section" aria-label="Beiträge">
  <div class="wrap">
    <div class="grid" style="row-gap:3.5rem">
      ${cards.split("</article>").filter(Boolean).map((c) => `<div style="grid-column:span 4" class="ins-col">${c}</article></div>`).join("")}
    </div>
  </div>
</section>
<style>@media (max-width:900px){.ins-col{grid-column:1/-1!important}}</style>
${ctaBand(r, {
  title: `Eine Frage, die hier nicht beantwortet wird? <em class="accent">Stellen Sie sie uns.</em>`,
  text: "Fachbeiträge ersetzen keine Betrachtung Ihres Einzelfalls. Im Erstgespräch gehen wir auf Ihre Situation ein.",
})}`;
  return {
    title: "Insights: Fachbeiträge zu Finanzen, Liquidität und Investitionen",
    description: "Fachbeiträge für KMU-Geschäftsführer: Finanzkennzahlen, Liquiditätsplanung und die richtigen Fragen vor einer Investition – verständlich erklärt.",
    body,
  };
}

export function article(r, a) {
  const others = ARTICLES.filter((x) => x.slug !== a.slug);
  const html = a.body.replace("__WATERFALL__", waterfall()).replace("__ROOT__", r);
  const body = `
<section class="article-hero">
  <div class="wrap">
    <div class="article-hero-crumb">${breadcrumb(r, [["Insights", "insights/"], [a.category]])}</div>
    <p class="eyebrow">${a.category}</p>
    <h1 class="h-xl">${a.title}</h1>
    <p class="lead" style="margin-top:1.75rem">${a.teaser}</p>
    <div class="article-meta"><span>Auremont Insights</span><span>${a.read} Lesezeit</span><span>Allgemeine Information, keine individuelle Beratung</span></div>
  </div>
</section>
<div class="wrap" style="margin-bottom:clamp(3rem,6vw,5rem)"><div class="media" style="aspect-ratio:21/9">${img(r, a.img, { eager: true, sizes: "100vw" })}</div></div>
<div class="wrap article-body">
  <nav class="article-toc" aria-labelledby="toc-title">
    <p class="h-sm" id="toc-title">Inhalt</p>
    <ol>${a.toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ol>
  </nav>
  <article class="prose">
    ${html}
    <p class="article-note">Dieser Beitrag dient der allgemeinen Information und ersetzt keine Beratung im Einzelfall. Steuerliche und rechtliche Folgen hängen von den konkreten Umständen ab.</p>
  </article>
  <div class="spacer" aria-hidden="true"></div>
</div>
<section class="section--tight white" aria-labelledby="more-title">
  <div class="wrap">
    <h2 class="h-sm" id="more-title" style="margin-bottom:1.5rem">Weitere Beiträge</h2>
    <div class="related" style="grid-template-columns:repeat(2,minmax(0,1fr))">
      ${others.map((o) => `<a href="${r}insights/${o.slug}/"><span class="num">${o.category}</span><span class="t">${o.title}</span></a>`).join("")}
    </div>
  </div>
</section>
${ctaBand(r, {
  title: `Was bedeutet das für <em class="accent">Ihr</em> Unternehmen?`,
  text: "Allgemeine Zusammenhänge sind ein Anfang. Im Erstgespräch betrachten wir Ihre konkrete Situation.",
  ps: PS,
})}`;
  return { title: a.seoTitle, description: a.description, body };
}

/* ---------- Karriere ---------- */
export function career(r) {
  const body = `
${pageHero(r, {
  crumbs: [["Karriere"]],
  eyebrow: "Karriere",
  h1: `Gute Beratung beginnt mit Menschen, die <em class="accent">weiterdenken.</em>`,
  lead: "Wer Unternehmen wirklich verstehen möchte, braucht mehr als Fachwissen. Es braucht Neugier, Verantwortungsbewusstsein und Interesse an den Menschen hinter den Zahlen.",
  image: "korridor",
  imageAlt: "Offener, lichter Arbeitsraum mit Glasfront und Stahlprofilen",
})}

<section class="section" aria-labelledby="arbeit-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Die Arbeit</p>
      <h2 class="h-lg" id="arbeit-title">Mandatsarbeit, die über das Verbuchen hinausgeht.</h2>
    </div>
    <div class="situations">
      <div class="reveal"><p class="q">Unternehmen kennenlernen</p><p>Bei Auremont betreuen Sie Mandate über längere Zeit. Sie lernen Geschäftsmodelle, Branchen und die Menschen kennen, die Unternehmen führen.</p></div>
      <div class="reveal"><p class="q">Zusammenhänge herstellen</p><p>Rechnungswesen, Steuern und Beratung greifen ineinander. Sie sehen, wie aus Buchungen Kennzahlen und aus Kennzahlen Entscheidungen werden.</p></div>
      <div class="reveal"><p class="q">Verantwortung übernehmen</p><p>Mandatsbetreuung bedeutet, Ansprechperson zu sein – für Fristen, Fragen und manchmal auch für schwierige Gespräche.</p></div>
      <div class="reveal"><p class="q">Gemeinsam besser werden</p><p>Komplexe Fragen werden im Team besprochen. Wissen wird geteilt, nicht gehütet.</p></div>
    </div>
  </div>
</section>

<section class="section dark" aria-labelledby="entwicklung-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Entwicklung</p>
      <h2 class="h-lg" id="entwicklung-title">Wie fachliche Entwicklung bei Auremont gedacht ist.</h2>
      <p class="muted" style="margin-top:1.25rem">Konzeptionelle Darstellung eines Entwicklungspfads – keine zugesicherten Leistungen.</p>
    </div>
    <ul class="ledger">
      <li class="reveal"><h3>Fundament</h3><p>Sicherheit in Finanzbuchhaltung, Mehrwertsteuer und Lohnadministration – die Grundlage jeder weiteren Entwicklung.</p></li>
      <li class="reveal"><h3>Mandatsverantwortung</h3><p>Eigene Mandate betreuen, Abschlüsse erstellen und mit Unternehmern über ihre Zahlen sprechen.</p></li>
      <li class="reveal"><h3>Spezialisierung</h3><p>Vertiefung in Steuern, Planung und Reporting oder Unternehmensberatung – je nach Interesse und Stärken.</p></li>
      <li class="reveal"><h3>Beratung auf Augenhöhe</h3><p>Begleitung von Investitions-, Wachstums- und Nachfolgefragen als finanzieller Sparringspartner der Geschäftsleitung.</p></li>
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="profil-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Wen wir suchen würden</p>
      <h2 class="h-lg" id="profil-title">Menschen, für die Zahlen Geschichten erzählen.</h2>
    </div>
    <div class="reveal">
      <ul class="notdo">
        <li>Sie arbeiten gerne sorgfältig – und verstehen Sorgfalt nicht als Selbstzweck.</li>
        <li>Sie fragen nach, wenn Sie etwas nicht verstehen, und erklären gerne, was Sie verstanden haben.</li>
        <li>Sie interessieren sich für Unternehmertum und die Entscheidungen, die dahinterstehen.</li>
        <li>Sie gehen vertraulich mit Informationen um und übernehmen Verantwortung für Ihre Arbeit.</li>
      </ul>
      <div class="model-fit" style="margin-top:2.5rem">
        <p class="h-sm">Offene Stellen</p>
        <div><p>Da Auremont ein fiktives Websitekonzept ist, gibt es keine ausgeschriebenen Stellen und keine Bewerbungsverfahren. Dieser Bereich zeigt, wie ein Treuhandunternehmen seine Arbeitgeberqualitäten glaubwürdig vermitteln kann.</p></div>
      </div>
    </div>
  </div>
</section>

${ctaBand(r, {
  title: `Interesse an der Idee hinter Auremont?`,
  text: "Auremont ist ein Konzept von Peakvio. Wenn Sie als Treuhandunternehmen Ihre Arbeitgeberqualitäten ähnlich klar vermitteln möchten, finden Sie weitere Informationen bei Peakvio.",
  button: "Zu Peakvio",
  href: "",
}).replace(`href="${r}"`, `href="${SITE.peakvio}" rel="noopener"`)}`;
  return {
    title: "Karriere bei Auremont: Treuhand und Beratung mit Weitblick",
    description: "Karriere bei Auremont: anspruchsvolle Mandatsarbeit, fachliche Entwicklung und Zusammenarbeit im Team – konzeptionell dargestellt.",
    body,
  };
}

/* ---------- Kontakt ---------- */
export function contact(r) {
  const chips = ["Treuhand und Rechnungswesen", "Steuern und Steuerplanung", "Lohnadministration", "Unternehmensberatung", "Externer CFO", "Noch unklar"];
  const body = `
${pageHero(r, {
  crumbs: [["Kontakt"]],
  eyebrow: "Kontakt · Erstgespräch",
  h1: `Der erste Schritt ist ein Gespräch. <em class="accent">Keine Verpflichtung.</em>`,
  lead: "Schildern Sie uns kurz Ihre Situation. Wir melden uns, um ein persönliches Erstgespräch zu vereinbaren – vor Ort in Zürich oder per Video.",
})}
<section class="section" aria-labelledby="form-title">
  <div class="wrap form-layout">
    <div>
      <div class="demo-flag" role="note">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="#343A40"/><path d="M10 5.5v6M10 13.5v1.2" stroke="#343A40" stroke-width="1.6"/></svg>
        <p><strong>Demonstrationsformular.</strong> Auremont ist ein fiktives Websitekonzept von Peakvio. Ihre Eingaben werden weder gespeichert noch versendet. Bitte geben Sie keine echten vertraulichen Informationen ein.</p>
      </div>
      <h2 class="h-lg" id="form-title" style="margin-bottom:2rem">Erstgespräch anfragen</h2>
      <form data-demo-form novalidate>
        <div class="form-grid">
          <div class="field" data-required data-error="Bitte geben Sie Ihren Vor- und Nachnamen an.">
            <label for="f-name">Vorname und Nachname</label>
            <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err">
            <p class="error" id="f-name-err" aria-live="polite"></p>
          </div>
          <div class="field" data-required data-error="Bitte geben Sie Ihr Unternehmen an.">
            <label for="f-company">Unternehmen</label>
            <input id="f-company" name="company" type="text" autocomplete="organization" required aria-describedby="f-company-err">
            <p class="error" id="f-company-err" aria-live="polite"></p>
          </div>
          <div class="field" data-required data-error="Bitte geben Sie eine gültige E-Mail-Adresse an.">
            <label for="f-email">E-Mail-Adresse</label>
            <input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-err">
            <p class="error" id="f-email-err" aria-live="polite"></p>
          </div>
          <div class="field" data-required data-error="Bitte wählen Sie die Unternehmensgrösse.">
            <label for="f-size">Unternehmensgrösse</label>
            <select id="f-size" name="size" required aria-describedby="f-size-err">
              <option value="">Bitte wählen</option>
              <option>1–4 Mitarbeitende</option>
              <option>5–19 Mitarbeitende</option>
              <option>20–49 Mitarbeitende</option>
              <option>50–100 Mitarbeitende</option>
              <option>Mehr als 100 Mitarbeitende</option>
            </select>
            <p class="error" id="f-size-err" aria-live="polite"></p>
          </div>
          <div class="field full" data-required data-error="Bitte wählen Sie mindestens einen Bereich – «Noch unklar» ist ebenfalls möglich.">
            <fieldset aria-describedby="f-help-err">
              <legend>Gewünschte Unterstützung</legend>
              <div class="chips">
                ${chips.map((c, i) => `<label class="chip"><input type="checkbox" name="support" value="${c}"${i === 0 ? ' aria-describedby="f-help-err"' : ""}><span>${c}</span></label>`).join("")}
              </div>
            </fieldset>
            <p class="error" id="f-help-err" aria-live="polite"></p>
          </div>
          <div class="field full">
            <label for="f-msg">Nachricht <span class="opt">(optional)</span></label>
            <textarea id="f-msg" name="message" rows="5" placeholder="Was beschäftigt Sie gerade? Zum Beispiel eine bevorstehende Investition, ein Treuhandwechsel oder die Planung einer Nachfolge."></textarea>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn" type="submit">Anfrage prüfen ${ARROW}</button>
          <button class="text-link" type="reset" style="background:none;border-top:0;border-left:0;border-right:0;cursor:pointer">Eingaben löschen</button>
        </div>
      </form>
      <div class="form-status" tabindex="-1" role="status">
        <h3>Ihre Angaben sind vollständig – und wurden nicht versendet.</h3>
        <p>Da es sich um ein Demonstrationsformular handelt, wurde keine Anfrage übermittelt und kein Termin gebucht. Ihre Eingaben bleiben ausschliesslich in Ihrem Browser und verschwinden, sobald Sie die Seite verlassen.</p>
      </div>
    </div>
    <aside class="contact-aside" aria-label="Was Sie erwartet">
      <div><p class="h-sm">Was Sie erwartet</p><p style="margin-top:.6rem">Ein Gespräch von rund 45 bis 60 Minuten. Sie schildern Ihre Situation, wir stellen Fragen. Unterlagen müssen Sie nicht vorbereiten.</p></div>
      <div><p class="h-sm">Nach dem Gespräch</p><p style="margin-top:.6rem">Auf Wunsch erhalten Sie einen schriftlichen Vorschlag zu Leistungsumfang und Zusammenarbeit. Eine Mandatsübernahme erfolgt erst nach gegenseitiger Abstimmung.</p></div>
      <div><p class="h-sm">Vertraulichkeit</p><p style="margin-top:.6rem">Was Sie uns im Erstgespräch anvertrauen, bleibt vertraulich – unabhängig davon, ob eine Zusammenarbeit zustande kommt.</p></div>
      <div><p class="h-sm">Standort</p><p style="margin-top:.6rem">Zürich (konzeptionell). Da Auremont fiktiv ist, werden bewusst keine Adresse und keine Telefonnummer angegeben.</p></div>
      <p class="ps" style="color:var(--navy)"><b style="color:var(--champ-ink)">P.S.</b><i>${PS}</i></p>
    </aside>
  </div>
</section>`;
  return {
    title: "Kontakt: Erstgespräch mit Auremont Treuhand vereinbaren",
    description: "Vereinbaren Sie ein unverbindliches Erstgespräch mit Auremont Treuhand. Demonstrationsformular – es werden keine Daten gespeichert oder versendet.",
    body,
  };
}

/* ---------- Rechtliches ---------- */
export function impressum(r) {
  const body = `
${pageHero(r, { crumbs: [["Impressum"]], eyebrow: "Rechtliches", h1: "Impressum", lead: "Angaben zu dieser Konzeptwebsite." })}
<section class="section legal" aria-label="Impressum">
  <div class="wrap split">
    <div></div>
    <div class="prose">
      <h2>Fiktives Unternehmenskonzept</h2>
      <p><strong>Auremont Treuhand ist ein fiktives Websitekonzept von Peakvio und bietet keine tatsächlichen Treuhanddienstleistungen an.</strong> Es besteht kein Unternehmen mit diesem Namen, das unter dieser Website Leistungen erbringt. Sämtliche Inhalte dienen ausschliesslich der Demonstration von Webdesign, Positionierung und digitaler Kommunikation für die Treuhandbranche.</p>
      <h2>Verantwortlich für Konzept, Gestaltung und Umsetzung</h2>
      <p>Peakvio<br>Website: <a href="${SITE.peakvio}" rel="noopener">peakvio.ch</a></p>
      <p>Die vollständigen Anbieterangaben von Peakvio finden Sie auf der Website von Peakvio.</p>
      <h2>Inhalte</h2>
      <p>Die Fachbeiträge, Mandatsbeispiele und Rechenbeispiele dienen der allgemeinen Information. Sie stellen keine Finanz-, Steuer- oder Rechtsberatung dar. Mandatsbeispiele sind ausdrücklich illustrativ und beschreiben keine realen Kundenmandate.</p>
      <h2>Bildnachweis</h2>
      <p>Fotografien: Unsplash, verwendet unter der Unsplash-Lizenz. Die Bilder sind lokal eingebunden und dienen der Illustration der Bildsprache. Sie zeigen keine Räumlichkeiten oder Mitarbeitenden eines realen Unternehmens.</p>
      <h2>Schriften</h2>
      <p>Newsreader und Instrument Sans, beide unter der SIL Open Font License. Die Schriften werden lokal ausgeliefert.</p>
      <h2>Haftung für Links</h2>
      <p>Diese Website enthält Links zu Peakvio. Für Inhalte externer Websites sind deren Betreiber verantwortlich.</p>
    </div>
  </div>
</section>`;
  return { title: "Impressum", description: "Impressum der Konzeptwebsite Auremont Treuhand – ein fiktives Websitekonzept von Peakvio.", body };
}

export function privacy(r) {
  const body = `
${pageHero(r, { crumbs: [["Datenschutzhinweise"]], eyebrow: "Rechtliches", h1: "Datenschutzhinweise", lead: "Wie diese Konzeptwebsite mit Daten umgeht – kurz gesagt: so zurückhaltend wie möglich." })}
<section class="section legal" aria-label="Datenschutzhinweise">
  <div class="wrap split">
    <div></div>
    <div class="prose">
      <h2>Grundsatz</h2>
      <p>Auremont Treuhand ist ein fiktives Websitekonzept von Peakvio. Diese Website wurde so gestaltet, dass sie ohne die Bearbeitung personenbezogener Daten durch die Website selbst auskommt.</p>
      <h2>Keine Cookies, kein Tracking</h2>
      <p>Diese Website setzt keine Cookies, verwendet keine Analyse- oder Marketingdienste und bindet keine Inhalte von Drittanbietern ein. Schriften und Bilder werden vom selben Server geladen wie die Website.</p>
      <h2>Kontaktformular</h2>
      <p>Das Kontaktformular ist ein reines Demonstrationsformular. Eingaben werden ausschliesslich in Ihrem Browser geprüft und weder gespeichert noch an einen Server übermittelt. Sie verschwinden, sobald Sie die Seite verlassen oder neu laden.</p>
      <h2>Liquiditätsrechner</h2>
      <p>Das interaktive Rechenbeispiel wird vollständig in Ihrem Browser berechnet. Eingaben werden nicht gespeichert und nicht übermittelt.</p>
      <h2>Hosting</h2>
      <p>Beim Aufruf einer Website verarbeitet der jeweilige Hosting-Anbieter technisch notwendige Daten wie IP-Adresse, Zeitpunkt des Zugriffs und abgerufene Seite, um die Website ausliefern und deren Sicherheit gewährleisten zu können. Welche Daten im Einzelnen anfallen, richtet sich nach dem Hosting-Anbieter, über den diese Konzeptwebsite veröffentlicht wird.</p>
      <h2>Externe Links</h2>
      <p>Wenn Sie einem Link zu Peakvio folgen, gelten dort die Datenschutzhinweise von Peakvio.</p>
      <h2>Kontakt</h2>
      <p>Für Fragen zu dieser Konzeptwebsite wenden Sie sich an Peakvio über <a href="${SITE.peakvio}" rel="noopener">peakvio.ch</a>.</p>
    </div>
  </div>
</section>`;
  return { title: "Datenschutzhinweise", description: "Datenschutzhinweise der Konzeptwebsite Auremont Treuhand: keine Cookies, kein Tracking, keine Übermittlung von Formulardaten.", body };
}

export function notFound(r) {
  const body = `
<section class="page-hero dark page-hero--plain">
  <div class="page-hero-grid"><div class="page-hero-copy" style="min-height:60vh">
    <p class="eyebrow">Seite nicht gefunden</p>
    <h1 class="display">Diese Seite gibt es nicht. <em class="accent">Den Überblick schon.</em></h1>
    <div class="btn-row"><a class="btn btn--light" href="${r}">Zur Startseite ${ARROW}</a><a class="btn btn--ghost" href="${r}leistungen/">Leistungen</a><a class="btn btn--ghost" href="${r}kontakt/">Kontakt</a></div>
  </div></div>
</section>`;
  return { title: "Seite nicht gefunden", description: "Die gesuchte Seite wurde nicht gefunden.", body };
}
