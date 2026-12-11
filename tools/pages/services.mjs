import { ARROW, ARROW_SM, SERVICES, img, pageHero, ctaBand, relatedServices } from "../lib.mjs";
import { modelsBlock } from "./home.mjs";
import { faqList } from "./home.mjs";

const DETAIL = {
  "treuhand-rechnungswesen": {
    seoTitle: "Treuhand und Rechnungswesen für KMU in Zürich",
    description: "Finanzbuchhaltung, Jahresabschluss und Mehrwertsteuer für Schweizer KMU: ein geordnetes Rechnungswesen als Grundlage für unternehmerische Entscheidungen.",
    eyebrow: "Leistung 01 · Treuhand und Rechnungswesen",
    h1: `Eine Buchhaltung, die mehr kann als <em class="accent">aufbewahren.</em>`,
    lead: "Ein geordnetes Rechnungswesen schafft die Grundlage dafür, dass Sie Ihre wirtschaftliche Situation nachvollziehen und sich auf Ihr Kerngeschäft konzentrieren können.",
    imageAlt: "Offener Arbeitsraum mit Glasfront und Besprechungstisch – Sinnbild für ein geordnetes Rechnungswesen",
    whyTitle: "Wann ein Treuhandpartner für das Rechnungswesen den Unterschied macht.",
    why: [
      ["«Unsere Zahlen kommen immer erst Monate später.»", "Wir verbuchen laufend statt gesammelt am Jahresende. So stehen Ihnen aktuelle Monats- oder Quartalszahlen zur Verfügung – dann, wenn Sie Entscheidungen treffen."],
      ["«Fristen behalten wir eher zufällig im Blick.»", "Ein gemeinsamer Fristenkalender für Mehrwertsteuer, Löhne, Steuern und Abschluss schafft Verlässlichkeit – und erspart kurzfristigen Stress."],
      ["«Die Buchhaltung bindet intern zu viel Zeit.»", "Klare Abläufe für Belege, Freigaben und Zahlungen entlasten Ihr Team. Was sich digitalisieren lässt, wird digitalisiert."],
      ["«Ich verstehe meinen Abschluss nur teilweise.»", "Wir besprechen den Jahresabschluss mit Ihnen – in verständlicher Sprache und mit Blick auf die Fragen, die Sie als Unternehmer beschäftigen."],
    ],
    scope: [
      ["Finanzbuchhaltung", "Laufende Verbuchung von Belegen, Abstimmung der Konten und Debitoren- sowie Kreditorenbuchhaltung – digital oder auf Basis Ihrer bestehenden Abläufe."],
      ["Monats- und Quartalsabschlüsse", "Periodische Abschlüsse mit Abgrenzungen, damit Ihre Zwischenzahlen aussagekräftig sind."],
      ["Jahresabschluss", "Erstellung von Bilanz, Erfolgsrechnung und Anhang nach den Vorgaben des Obligationenrechts sowie Vorbereitung für die Revision, falls erforderlich."],
      ["Mehrwertsteuer", "Erstellung der Mehrwertsteuerabrechnungen, Abstimmung mit der Buchhaltung und Unterstützung bei Fragen zur Abrechnungsmethode."],
      ["Fristenkoordination", "Ein Kalender aller relevanten Termine – von der Mehrwertsteuer bis zur Generalversammlung."],
      ["Besprechung der Zahlen", "Der Abschluss ist kein Dokument zum Ablegen. Wir erläutern, was die Zahlen für Ihr Unternehmen bedeuten."],
    ],
    model: ["Auremont Basis", "Treuhand und Rechnungswesen bilden den Kern von Auremont Basis – und die Grundlage aller weiteren Mandatsmodelle."],
    faq: [
      { q: "Mit welcher Buchhaltungssoftware arbeiten Sie?", a: "<p>Wir arbeiten mit gängigen Schweizer Cloud-Lösungen und können in vielen Fällen Ihre bestehende Software übernehmen. Welche Lösung sinnvoll ist, hängt von Ihren Abläufen und Ihrem Belegvolumen ab.</p>" },
      { q: "Können wir einen Teil der Buchhaltung intern behalten?", a: "<p>Ja. Häufig erfasst das Unternehmen Rechnungen oder Zahlungen selbst, und wir übernehmen Kontrolle, Abschlüsse und Auswertung. Wichtig ist eine klare Aufteilung der Zuständigkeiten.</p>" },
    ],
    cta: "Lassen Sie uns gemeinsam ansehen, wie Ihr Rechnungswesen heute organisiert ist – und was es Ihnen künftig zeigen sollte.",
  },
  "steuern-steuerplanung": {
    seoTitle: "Steuerberatung und Steuerplanung für Unternehmen",
    description: "Steuerberatung für Schweizer KMU und ihre Inhaber: Steuererklärungen, vorausschauende Steuerplanung und Prüfung steuerlicher Folgen vor wichtigen Entscheidungen.",
    eyebrow: "Leistung 02 · Steuern und Steuerplanung",
    h1: `Steuern verstehen, <em class="accent">bevor</em> Sie entscheiden.`,
    lead: "Verstehen Sie die steuerlichen Auswirkungen Ihrer Entscheidungen, bevor Sie diese treffen. Steuerplanung ist bei Auremont kein Jahresendritual, sondern Teil der laufenden Zusammenarbeit.",
    imageAlt: "Heller, ruhiger Raum mit Sesseln – Atmosphäre für vertrauliche Gespräche",
    whyTitle: "Wann eine vorausschauende Steuerplanung sinnvoll ist.",
    why: [
      ["«Wir planen eine Investition.»", "Zeitpunkt, Finanzierung und Abschreibung einer Investition beeinflussen Ergebnis und Steuerbelastung. Diese Fragen gehören vor den Entscheid."],
      ["«Lohn oder Dividende?»", "Die Frage, wie Sie sich als Inhaber aus dem Unternehmen entschädigen, hat Folgen für Steuern, Sozialversicherungen und Vorsorge. Sie verdient eine Betrachtung im Gesamtzusammenhang."],
      ["«Die Steuerrechnung kam überraschend.»", "Eine Steuerplanung im Jahresverlauf hilft, Rückstellungen und Vorauszahlungen in die Liquiditätsplanung einzubeziehen."],
      ["«Wir denken an eine Nachfolge oder Umstrukturierung.»", "Bei Nachfolge, Rechtsformwechsel oder Umstrukturierung sind steuerliche Fragen oft entscheidend für die Wahl der Variante. Je früher sie geklärt sind, desto mehr Möglichkeiten bleiben."],
    ],
    scope: [
      ["Steuererklärungen für Unternehmen", "Erstellung der Steuererklärung Ihrer Gesellschaft, abgestimmt auf den Jahresabschluss."],
      ["Steuererklärungen für Inhaber", "Auf Wunsch betreuen wir auch die private Steuererklärung von Unternehmern – mit Blick auf die Verbindungen zwischen Unternehmen und Privatperson."],
      ["Vorausschauende Steuerplanung", "Prüfung der steuerlichen Auswirkungen geplanter Entscheidungen im Jahresverlauf."],
      ["Prüfung von Veranlagungen", "Kontrolle der Steuerveranlagungen und Begleitung im Austausch mit den Steuerbehörden."],
      ["Mehrwertsteuerfragen", "Klärung von Fragen zur Mehrwertsteuer bei neuen Geschäftsfeldern, Leistungen ins Ausland oder Änderungen der Abrechnungsmethode."],
      ["Koordination mit Spezialisten", "Bei komplexen Fragen – etwa im internationalen Steuerrecht – ziehen wir in Absprache mit Ihnen spezialisierte Fachpersonen bei."],
    ],
    model: ["Auremont Perspektive", "Vorausschauende Steuerplanung ist Bestandteil von Auremont Perspektive. Einzelne Steuerfragen können auch separat beauftragt werden."],
    faq: [
      { q: "Können Sie verbindlich sagen, wie viel Steuern wir sparen?", a: "<p>Nein – und davor sollten Sie bei jedem Anbieter vorsichtig sein. Steuerliche Folgen hängen von Kanton, Gemeinde, Rechtsform und Einzelfall ab. Wir zeigen Ihnen die Auswirkungen verschiedener Varianten nachvollziehbar auf, damit Sie informiert entscheiden können.</p>" },
      { q: "Betreuen Sie auch Unternehmen ausserhalb des Kantons Zürich?", a: "<p>Grundsätzlich ja. Auremont ist konzeptionell in Zürich verankert, die Zusammenarbeit kann aber auch mit Unternehmen in anderen Kantonen erfolgen.</p>" },
    ],
    cta: "Gibt es eine Entscheidung, deren steuerliche Folgen Sie vorab kennen möchten? Lassen Sie uns darüber sprechen.",
  },
  lohnadministration: {
    seoTitle: "Lohnadministration und Lohnbuchhaltung in der Schweiz",
    description: "Lohnbuchhaltung für Schweizer KMU: monatliche Lohnabrechnungen, Sozialversicherungen, Quellensteuer und Lohnausweise – zuverlässig und nachvollziehbar.",
    eyebrow: "Leistung 03 · Lohnadministration",
    h1: `Löhne, die stimmen. <em class="accent">Jeden Monat.</em>`,
    lead: "Entlasten Sie Ihr Unternehmen bei der Lohnverarbeitung und schaffen Sie nachvollziehbare administrative Abläufe. Ihre Mitarbeitenden verlassen sich darauf – Sie sollten es auch können.",
    imageAlt: "Langer, heller Korridor mit klarer Ordnung – Sinnbild für verlässliche Administration",
    whyTitle: "Wann es sich lohnt, die Lohnadministration abzugeben.",
    why: [
      ["«Die Lohnverarbeitung hängt an einer Person.»", "Fällt diese Person aus, wird es kritisch. Eine externe Lohnadministration schafft Kontinuität und Vertretung."],
      ["«Unser Personalbestand wächst.»", "Mit jeder Einstellung steigen die Anforderungen: Eintritte, Austritte, Teilzeit, Quellensteuer, Zulagen. Klare Abläufe werden wichtiger."],
      ["«Die Jahresendarbeiten sind jedes Mal ein Kraftakt.»", "Lohnausweise, Sozialversicherungsdeklarationen und Abstimmungen lassen sich mit sauberer Vorbereitung im Jahresverlauf deutlich entlasten."],
      ["«Ich möchte die Personalkosten besser verstehen.»", "Die Lohnbuchhaltung liefert die Daten für Personalplanung und Budget. Wir verbinden beides."],
    ],
    scope: [
      ["Monatliche Lohnabrechnungen", "Berechnung und Erstellung der Lohnabrechnungen inklusive Zulagen, Spesen und Abzüge sowie Vorbereitung der Lohnzahlungen."],
      ["Sozialversicherungen", "Abrechnung und Deklaration gegenüber AHV-Ausgleichskasse, Pensionskasse, Unfall- und Krankentaggeldversicherung."],
      ["Quellensteuer", "Abrechnung der Quellensteuer für quellensteuerpflichtige Mitarbeitende."],
      ["Ein- und Austritte", "Anmeldungen, Abmeldungen und die zugehörigen Meldungen an die Versicherungen."],
      ["Jahresendarbeiten", "Erstellung der Lohnausweise, Jahresdeklarationen und Abstimmung mit der Finanzbuchhaltung."],
      ["Auswertungen", "Übersichten über Personalkosten als Grundlage für Budget und Personalplanung."],
    ],
    model: ["Auremont Basis", "Die Lohnadministration ist Bestandteil von Auremont Basis und kann auch als einzelne Leistung beauftragt werden."],
    faq: [
      { q: "Wie werden Lohndaten bei Ihnen geschützt?", a: "<p>Lohndaten sind besonders schützenswert. Zugriff haben nur die Personen, die Ihr Mandat betreuen, und der Austausch erfolgt über verschlüsselte Kanäle. Die Einzelheiten halten wir in der Mandatsvereinbarung fest.</p>" },
      { q: "Was benötigen Sie von uns jeden Monat?", a: "<p>In der Regel nur die Veränderungen: Ein- und Austritte, Lohnanpassungen, Spesen, Absenzen und besondere Vorkommnisse. Wie die Meldung erfolgt, legen wir gemeinsam fest.</p>" },
    ],
    cta: "Erzählen Sie uns, wie Ihre Lohnverarbeitung heute organisiert ist. Wir zeigen Ihnen, wie eine Übergabe aussehen könnte.",
  },
  unternehmensberatung: {
    seoTitle: "Unternehmensberatung für KMU in Zürich",
    description: "Unternehmensberatung für Schweizer KMU: Investitionsplanung, Liquiditätsplanung, Wachstum und Unternehmensnachfolge auf einer fundierten finanziellen Grundlage.",
    eyebrow: "Leistung 04 · Unternehmensberatung",
    h1: `Grosse Entscheidungen brauchen eine <em class="accent">belastbare Grundlage.</em>`,
    lead: "Beurteilen Sie Investitionen, Wachstumsmöglichkeiten und Veränderungen auf einer fundierten finanziellen Grundlage. Unsere Beratung baut auf Zahlen auf, die wir kennen – weil wir sie selbst führen.",
    imageAlt: "Hände arbeiten an grossformatigen Plänen – Sinnbild für sorgfältige Planung",
    whyTitle: "Typische Situationen, in denen Unternehmer Beratung suchen.",
    why: [
      ["«Wir möchten wachsen – aber kontrolliert.»", "Wachstum bindet Liquidität: in Personal, Lager, Vorfinanzierung von Aufträgen. Szenarien zeigen, welches Tempo Ihr Unternehmen finanziell tragen kann."],
      ["«Eine grössere Investition steht an.»", "Wir vergleichen Finanzierungsvarianten, prüfen Annahmen und zeigen die Auswirkungen auf Liquidität, Bilanz und Ergebnis."],
      ["«Ich denke über meine Nachfolge nach.»", "Eine Nachfolge braucht Zeit. Wir strukturieren finanzielle, organisatorische und steuerliche Fragen frühzeitig und koordinieren bei Bedarf weitere Fachpersonen."],
      ["«Die Bank möchte eine Planung sehen.»", "Wir erstellen mit Ihnen eine nachvollziehbare Planung und bereiten Sie auf Finanzierungsgespräche vor."],
    ],
    scope: [
      ["Liquiditätsplanung", "Rollierende Planung über zwölf bis vierundzwanzig Monate, abgestimmt auf Ihr Geschäftsmodell und Ihre Saisonalität."],
      ["Budgetierung", "Ein Budget, das als Führungsinstrument dient – nicht nur als Pflichtübung."],
      ["Investitionsplanung", "Wirtschaftlichkeits- und Liquiditätsbetrachtung geplanter Investitionen inklusive Finanzierungsvarianten."],
      ["Szenarioanalysen", "Vorsichtige, erwartete und ambitionierte Varianten, damit Entscheidungen auch unter Unsicherheit tragfähig sind."],
      ["Finanzierungsbegleitung", "Vorbereitung von Unterlagen und Begleitung bei Gesprächen mit Banken und weiteren Finanzierungspartnern."],
      ["Nachfolgeplanung", "Strukturierung der Nachfolge, Bewertungsgrundlagen, Zeitplan und Koordination mit Rechtsberatung und Notariat."],
    ],
    model: ["Auremont Strategie", "Unternehmensberatung ist Kern von Auremont Strategie. Einzelne Projekte wie eine Investitionsplanung können auch separat beauftragt werden."],
    faq: [
      { q: "Übernehmen Sie Beratung auch ohne laufendes Treuhandmandat?", a: "<p>Ja, für klar umrissene Projekte. Am wirkungsvollsten ist Beratung allerdings dann, wenn sie auf einem Rechnungswesen aufbaut, das wir kennen.</p>" },
      { q: "Wie lange dauert eine Investitions- oder Nachfolgeplanung?", a: "<p>Das hängt von Umfang und Ausgangslage ab. Eine Investitionsplanung ist oft in einigen Wochen erarbeitet, eine Nachfolge begleiten wir typischerweise über einen deutlich längeren Zeitraum. Den Zeitplan legen wir zu Beginn gemeinsam fest.</p>" },
    ],
    cta: "Welche Entscheidung beschäftigt Sie gerade? Schildern Sie uns die Ausgangslage – wir zeigen Ihnen, wie wir sie angehen würden.",
  },
  "externe-cfo-dienstleistungen": {
    seoTitle: "Externe CFO-Dienstleistungen für KMU",
    description: "Externer CFO für Schweizer KMU: finanzielle Führung, Reporting, Planung und Sparring für die Geschäftsleitung – ohne eigene CFO-Stelle aufzubauen.",
    eyebrow: "Leistung 05 · Externe CFO-Dienstleistungen",
    h1: `Finanzielle Führung, <em class="accent">ohne eine eigene CFO-Stelle.</em>`,
    lead: "Erweitern Sie Ihre finanziellen Führungskompetenzen, ohne zwingend eine eigene CFO-Stelle aufzubauen. Ein externer CFO bringt Struktur, Weitblick und einen unabhängigen Blick in Ihre Geschäftsleitung.",
    imageAlt: "Glasfassaden von Bürogebäuden aus der Froschperspektive – Sinnbild für Weitblick",
    whyTitle: "Wann ein externer CFO sinnvoll ist.",
    why: [
      ["«Finanzen sind bei uns Chefsache – neben allem anderen.»", "Viele Geschäftsführer tragen die finanzielle Verantwortung zusätzlich zu Vertrieb, Personal und Betrieb. Ein externer CFO schafft Entlastung, ohne die Kontrolle abzugeben."],
      ["«Für eine Vollzeitstelle sind wir zu klein.»", "Die Aufgaben eines CFO fallen auch in KMU an – nur nicht in vollem Umfang. Ein externes Mandat passt sich dem tatsächlichen Bedarf an."],
      ["«Wir stehen vor einer Phase mit vielen Entscheidungen.»", "Wachstum, Finanzierung, Übernahme oder Nachfolge: In intensiven Phasen braucht die Geschäftsleitung ein finanzielles Gegenüber."],
      ["«Verwaltungsrat und Bank erwarten mehr Transparenz.»", "Ein strukturiertes Reporting und eine verlässliche Planung verbessern die Gesprächsgrundlage mit allen Beteiligten."],
    ],
    scope: [
      ["Management-Reporting", "Ein kompaktes, regelmässiges Reporting mit den Kennzahlen, die für Ihr Unternehmen relevant sind."],
      ["Planung und Budget", "Verantwortung für Budgetprozess, Liquiditätsplanung und Mittelfristplanung."],
      ["Teilnahme an Geschäftsleitungssitzungen", "Finanzielle Perspektive in Entscheidungen der Geschäftsleitung – im vereinbarten Rhythmus."],
      ["Vorbereitung von Verwaltungsratssitzungen", "Aufbereitung der Finanzinformationen für Verwaltungsrat und Eigentümer."],
      ["Finanzierung und Bankbeziehungen", "Vorbereitung und Begleitung von Finanzierungsgesprächen."],
      ["Aufbau der Finanzfunktion", "Klare Prozesse, Zuständigkeiten und Kontrollen im Finanzbereich – auch als Vorbereitung auf eine spätere interne Lösung."],
    ],
    model: ["Auremont Strategie", "Externe CFO-Dienstleistungen sind Bestandteil von Auremont Strategie. Umfang und Rhythmus werden individuell vereinbart."],
    faq: [
      { q: "Wie viel Zeit investiert ein externer CFO?", a: "<p>Das richtet sich nach Ihrem Bedarf – von einer monatlichen Finanzbesprechung bis zu einem festen Tag pro Woche. Der Umfang kann in intensiven Phasen erhöht und danach wieder reduziert werden.</p>" },
      { q: "Ersetzt ein externer CFO unsere interne Buchhaltung?", a: "<p>Nein, er ergänzt sie. Die laufende Buchhaltung kann intern bleiben oder ebenfalls von Auremont geführt werden. Der externe CFO verantwortet die Auswertung, Planung und finanzielle Führung.</p>" },
    ],
    cta: "Lassen Sie uns besprechen, welche finanziellen Führungsaufgaben in Ihrem Unternehmen heute offen sind.",
  },
};

export function servicePage(r, slug) {
  const s = SERVICES.find((x) => x.slug === slug);
  const d = DETAIL[slug];
  const idx = SERVICES.indexOf(s) + 1;
  const body = `
${pageHero(r, {
  crumbs: [["Leistungen", "leistungen/"], [s.name]],
  eyebrow: d.eyebrow,
  h1: d.h1,
  lead: d.lead,
  image: s.img,
  imageAlt: d.imageAlt,
  actions: `<a class="btn btn--light" href="${r}kontakt/">Erstgespräch vereinbaren ${ARROW}</a><a class="btn btn--ghost" href="#leistungsumfang">Leistungsumfang ansehen</a>`,
})}

<section class="section" aria-labelledby="why-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Ausgangslage</p>
      <h2 class="h-lg" id="why-title">${d.whyTitle}</h2>
    </div>
    <div class="situations">
      ${d.why.map(([q, a]) => `<div class="reveal"><p class="q">${q}</p><p>${a}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section dark" id="leistungsumfang" aria-labelledby="scope-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Leistungsumfang</p>
      <h2 class="h-lg" id="scope-title">Was die Zusammenarbeit konkret umfasst.</h2>
      <p class="muted" style="margin-top:1.25rem">Der genaue Umfang wird in der Mandatsvereinbarung festgelegt. Sie entscheiden, welche Aufgaben Sie übertragen.</p>
    </div>
    <ul class="ledger">
      ${d.scope.map(([t, x]) => `<li class="reveal"><h3>${t}</h3><p>${x}</p></li>`).join("")}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="work-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Arbeitsweise</p>
      <h2 class="h-lg" id="work-title">Wie wir vorgehen.</h2>
    </div>
    <div>
      <ol class="steps" style="margin-top:0">
        <li class="step reveal"><span class="dot">Verstehen</span><p>Wir klären Ihre Ausgangslage, Ihre Ziele und die bestehenden Abläufe.</p></li>
        <li class="step reveal reveal-d1"><span class="dot">Ordnen</span><p>Wir schaffen klare Zuständigkeiten, Fristen und eine verlässliche Datengrundlage.</p></li>
        <li class="step reveal reveal-d2"><span class="dot">Vorausdenken</span><p>Wir besprechen mit Ihnen, was die Zahlen für kommende Entscheidungen bedeuten.</p></li>
      </ol>
      <div class="model-fit reveal" style="margin-top:3.5rem">
        <p class="h-sm">Passendes Mandatsmodell</p>
        <div>
          <p class="h-md" style="margin-bottom:.5rem">${d.model[0]}</p>
          <p>${d.model[1]}</p>
          <p style="margin-top:1rem"><a class="text-link" href="${r}leistungen/#mandatsmodelle">Mandatsmodelle vergleichen ${ARROW_SM}</a></p>
        </div>
      </div>
      <p style="margin-top:2rem"><a class="text-link" href="${r}#beratungsansatz">Den vollständigen Beratungsansatz ansehen ${ARROW_SM}</a></p>
    </div>
  </div>
</section>

<section class="section white" aria-labelledby="sfaq-title">
  <div class="wrap faq-layout">
    <div class="faq-aside reveal">
      <p class="eyebrow">Fragen zu ${s.short}</p>
      <h2 class="h-lg" id="sfaq-title">Was häufig gefragt wird.</h2>
      <p><a class="text-link" href="${r}#faq">Alle allgemeinen Fragen ${ARROW_SM}</a></p>
    </div>
    ${faqList(d.faq)}
  </div>
</section>

<section class="section--tight" aria-labelledby="rel-title">
  <div class="wrap">
    <h2 class="h-sm" id="rel-title" style="margin-bottom:1.5rem">Weitere Leistungen</h2>
    ${relatedServices(r, slug)}
  </div>
</section>

${ctaBand(r, {
  title: `${s.name}: <em class="accent">Ein Gespräch klärt mehr als jede Broschüre.</em>`,
  text: d.cta,
  ps: "Sie müssen nicht bereits wissen, welche Treuhandleistungen Sie benötigen. Genau das lässt sich in einem ersten Gespräch klären.",
})}`;
  return { title: d.seoTitle, description: d.description, body, idx };
}

export function servicesOverview(r) {
  const rows = SERVICES.map(
    (s, i) => `<li><a href="${r}leistungen/${s.slug}/">
      <span class="num">0${i + 1}</span>
      <span class="name">${s.name}</span>
      <span class="go">${ARROW_SM}</span>
      <span class="desc">${s.teaser}</span>
    </a></li>`
  ).join("");
  const body = `
${pageHero(r, {
  crumbs: [["Leistungen"]],
  eyebrow: "Leistungen und Mandatsmodelle",
  h1: `Treuhand, Steuern und Beratung – <em class="accent">aus einer Hand.</em>`,
  lead: "Auremont verbindet laufendes Rechnungswesen, vorausschauende Steuerplanung und persönliche Unternehmensberatung in einer kontinuierlichen Zusammenarbeit. Die Buchhaltung ist nicht das Endprodukt. Sie ist die Grundlage für fundierte unternehmerische Entscheidungen.",
  image: "gipfel",
  imageAlt: "Person auf einem verschneiten Grat mit Blick auf einen Alpengipfel – Sinnbild für Überblick",
  actions: `<a class="btn btn--light" href="${r}kontakt/">Erstgespräch vereinbaren ${ARROW}</a><a class="btn btn--ghost" href="#mandatsmodelle">Mandatsmodelle ansehen</a>`,
})}

<section class="section white" aria-labelledby="fach-title">
  <div class="wrap">
    <div class="services-head">
      <div class="reveal">
        <p class="eyebrow">Fachgebiete</p>
        <h2 class="h-xl" id="fach-title">Fünf Fachgebiete. <em class="accent">Ein durchgehender Blick auf Ihr Unternehmen.</em></h2>
      </div>
      <p class="reveal">Jedes Fachgebiet hat eine eigene Seite mit Leistungsumfang, typischen Situationen und häufigen Fragen.</p>
    </div>
    <ul class="service-index">${rows}</ul>
  </div>
</section>

<section class="section dark" id="mandatsmodelle" aria-labelledby="mm-title">
  <div class="wrap">
    <div class="models-head">
      <div class="reveal">
        <p class="eyebrow">Mandatsmodelle</p>
        <h2 class="h-xl" id="mm-title">So viel Unterstützung, wie Ihr Unternehmen benötigt.</h2>
      </div>
      <p class="lead reveal">Drei Modelle, die aufeinander aufbauen – von der finanziellen Ordnung über die finanzielle Kontrolle bis zum unternehmerischen Weitblick.</p>
    </div>
    ${modelsBlock(r)}
    <div class="models-foot">
      <p class="muted small">Keine Preispakete: Leistungsumfang und Vergütung werden im Rahmen einer individuellen Mandatsvereinbarung festgelegt. Einzelne Leistungen können auch separat beauftragt werden.</p>
      <div class="btn-row"><a class="btn btn--light" href="${r}kontakt/">Passendes Mandatsmodell besprechen ${ARROW}</a></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="unterschied-title">
  <div class="wrap split">
    <div class="sticky reveal">
      <p class="eyebrow">Orientierung</p>
      <h2 class="h-lg" id="unterschied-title">Welches Modell passt zu welcher Situation?</h2>
    </div>
    <ul class="ledger">
      <li class="reveal"><h3>Auremont Basis</h3><p>Sie möchten, dass Buchhaltung, Mehrwertsteuer, Löhne und Abschluss zuverlässig erledigt sind – und dass jemand die Fristen im Blick behält. Sie sind mit Ihrer Planung gut aufgestellt und suchen vor allem Entlastung.</p></li>
      <li class="reveal"><h3>Auremont Perspektive</h3><p>Sie möchten unterjährig wissen, wo Ihr Unternehmen steht, ein Budget als Führungsinstrument nutzen und steuerliche Folgen vor Entscheidungen kennen. Regelmässige Finanzbesprechungen sind Ihnen wichtig.</p></li>
      <li class="reveal"><h3>Auremont Strategie</h3><p>Sie stehen vor einer grösseren Investition, einer Wachstumsphase oder einer Nachfolge – und möchten einen finanziellen Sparringspartner, der Ihr Unternehmen kennt und Verantwortung mitträgt.</p></li>
    </ul>
  </div>
</section>

${ctaBand(r, {
  title: `Nicht sicher, welches Modell passt? <em class="accent">Das ist normal.</em>`,
  text: "Im Erstgespräch klären wir gemeinsam, welche Unterstützung für Ihre Situation sinnvoll ist – und welche nicht.",
  ps: "Sie müssen nicht bereits wissen, welche Treuhandleistungen Sie benötigen. Genau das lässt sich in einem ersten Gespräch klären.",
})}`;
  return {
    title: "Leistungen und Mandatsmodelle: Treuhand für KMU in Zürich",
    description: "Treuhand, Steuerberatung, Lohnadministration, Unternehmensberatung und externe CFO-Dienstleistungen für Schweizer KMU – in drei aufeinander aufbauenden Mandatsmodellen.",
    body,
  };
}
