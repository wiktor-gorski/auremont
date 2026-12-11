// Inhalte: Mandatssituationen, FAQ, Insights-Artikel

export const CASES = [
  {
    key: "wachstum",
    label: "Wachstum",
    sector: "Dienstleistungsunternehmen",
    img: "arbeitstisch",
    title: "Zusätzliche Stellen schaffen – ab wann trägt sich der nächste Wachstumsschritt?",
    start: "Ein etabliertes Dienstleistungsunternehmen mit stabilem Kundenstamm arbeitet an seiner Kapazitätsgrenze. Die Geschäftsleitung plant zusätzliche Einstellungen.",
    question: "Wie viel zusätzlicher Umsatz ist nötig, damit sich die neuen Stellen tragen – und reicht die Liquidität für die Anlaufphase, in der die Personalkosten bereits anfallen, der Umsatz aber noch nicht?",
    approach: "Gemeinsam werden Personalkosten inklusive Sozialversicherungsbeiträgen, Umsatzannahmen und die Einarbeitungszeit betrachtet. Daraus entstehen Liquiditätsszenarien – vorsichtig, erwartet und ambitioniert.",
    benefit: "Eine Entscheidung auf nachvollziehbarer Grundlage: Die Geschäftsleitung weiss, ab wann sich die Einstellungen voraussichtlich tragen und welche Reserve bis dahin nötig ist.",
    asks: [
      "Wie ausgelastet sind die bestehenden Mitarbeitenden tatsächlich?",
      "Wie schnell werden neue Mitarbeitende produktiv?",
      "Wie verlässlich ist die Nachfrage, die das Wachstum begründet?",
      "Welche Zahlungsfristen gelten bei Ihren Kunden?",
    ],
    docs: ["Letzte Jahresrechnung und aktuelle Zwischenzahlen", "Lohnliste und geplante Stellenprofile", "Auftragsbestand oder Umsatzplanung", "Bestehende Kredit- und Leasingverträge"],
    model: "Auremont Perspektive",
  },
  {
    key: "investition",
    label: "Investition",
    sector: "Inhabergeführtes Unternehmen",
    img: "planung",
    title: "Eine grössere Investition – aus eigenen Mitteln, mit Bankkredit oder geleast?",
    start: "Ein inhabergeführtes Unternehmen prüft eine grössere Investition in Anlagen und Infrastruktur. Ein Teil der Mittel wäre vorhanden, die Reserve würde dadurch aber deutlich kleiner.",
    question: "Welche Finanzierungsform passt zur eigenen Liquidität und Risikobereitschaft – und wie verändert die Investition Bilanz, Ergebnis und Steuerbelastung der kommenden Jahre?",
    approach: "Verschiedene Finanzierungsmöglichkeiten – Eigenmittel, Bankkredit, Leasing und Kombinationen – werden mit ihren Auswirkungen auf Liquidität, Eigenkapital und Ergebnis gegenübergestellt. Steuerliche Aspekte werden vor dem Entscheid geprüft.",
    benefit: "Eine vergleichbare Entscheidungsgrundlage für die Geschäftsleitung und gut vorbereitete Unterlagen für Gespräche mit Finanzierungspartnern.",
    asks: [
      "Welches Problem soll die Investition lösen – Kapazität, Effizienz oder Ersatz?",
      "Wann fallen die Zahlungen an, und wann wirkt die Investition?",
      "Was geschieht, wenn der erwartete Nutzen später oder kleiner eintritt?",
      "Gibt es Alternativen, etwa eine schrittweise Umsetzung?",
    ],
    docs: ["Offerten und Investitionsantrag", "Aktuelle Bilanz und Erfolgsrechnung", "Liquiditätsplanung, falls vorhanden", "Bestehende Finanzierungsverträge"],
    model: "Auremont Strategie",
  },
  {
    key: "nachfolge",
    label: "Unternehmensnachfolge",
    tab: "Nachfolge",
    sector: "Familienunternehmen",
    img: "tal",
    title: "Die Übergabe vorbereiten, bevor sie dringend wird.",
    start: "Ein Unternehmer möchte die langfristige Übergabe seines Betriebs vorbereiten. Ob innerhalb der Familie, an das Kader oder an Dritte, ist noch offen.",
    question: "Welche Varianten der Übergabe sind realistisch, welche Wertvorstellungen bestehen – und welche finanziellen, organisatorischen und steuerlichen Fragen sollten früh geklärt werden?",
    approach: "Finanzielle, organisatorische und steuerliche Fragestellungen werden frühzeitig strukturiert: Bewertungsgrundlagen, Trennung von betrieblichem und privatem Vermögen, Vorsorge des Unternehmers und ein realistischer Zeitplan. Wo nötig, werden Rechtsberatung und Notariat beigezogen.",
    benefit: "Mehr Handlungsspielraum, weil Entscheidungen nicht unter Zeitdruck fallen – und ein Fahrplan, den alle Beteiligten nachvollziehen können.",
    asks: [
      "Welchen Zeithorizont haben Sie sich vorgestellt?",
      "Welche Rolle möchten Sie nach der Übergabe noch spielen?",
      "Wie stark hängt das Unternehmen heute von Ihrer Person ab?",
      "Welche Erwartungen haben Familie, Kader oder mögliche Käufer?",
    ],
    docs: ["Jahresrechnungen der letzten Jahre", "Übersicht über betriebliche und private Vermögenswerte", "Vorsorgeausweise", "Organigramm und Schlüsselfunktionen"],
    model: "Auremont Strategie",
  },
];

export const FAQ = [
  {
    q: "Für welche Unternehmen eignet sich die Zusammenarbeit?",
    a: `<p>Für etablierte, meist inhabergeführte Schweizer KMU mit ungefähr 5 bis 100 Mitarbeitenden – etwa aus Dienstleistung, Handel, Gewerbe oder Produktion. Entscheidend ist weniger die Grösse als die Fragestellung: Auremont passt besonders dann, wenn Sie neben einer korrekten Buchhaltung auch eine Grundlage für unternehmerische Entscheidungen suchen.</p><p>Wenn ein anderer Partner besser zu Ihrer Situation passt, sagen wir Ihnen das im Erstgespräch offen.</p>`,
  },
  {
    q: "Können wir einzelne Leistungen in Anspruch nehmen?",
    a: `<p>Ja. Sie können zum Beispiel nur die Lohnadministration übertragen oder eine Steuerplanung zu einem konkreten Vorhaben beauftragen. Die drei Mandatsmodelle sind eine Orientierung dafür, welche Leistungen sinnvoll zusammenspielen – kein Paket, das Sie vollständig übernehmen müssen.</p>`,
  },
  {
    q: "Wie läuft ein Treuhandwechsel ab?",
    a: `<p>Ein Wechsel lässt sich gut planen. Häufig bietet sich ein Geschäftsjahresende oder der Abschluss eines laufenden Jahres als Zeitpunkt an. Der Ablauf:</p><ol><li><strong>Bestandesaufnahme:</strong> Wir verschaffen uns einen Überblick über Abschlüsse, offene Fristen und laufende Verfahren.</li><li><strong>Übergabe der Unterlagen:</strong> Vorjahresabschlüsse, Kontenplan, Steuerveranlagungen, Mehrwertsteuerabrechnungen, Lohnunterlagen und Zugänge zur Buchhaltungssoftware.</li><li><strong>Koordination:</strong> In Absprache mit Ihnen klären wir offene Punkte mit Ihrem bisherigen Treuhandpartner.</li><li><strong>Zeitplan:</strong> Sie erhalten eine schriftliche Übersicht, wer bis wann wofür zuständig ist.</li></ol>`,
  },
  {
    q: "Wie werden die Kosten einer Zusammenarbeit festgelegt?",
    a: `<p>Die Vergütung richtet sich nach dem vereinbarten Leistungsumfang, dem Belegvolumen, der Anzahl Mitarbeitender in der Lohnadministration, der Ausgangslage Ihres Rechnungswesens und der gewünschten Beratungsintensität. Wiederkehrende Leistungen lassen sich oft pauschal vereinbaren, Projekte wie eine Nachfolgeplanung nach Aufwand oder mit einem Kostendach.</p><p>Sie erhalten vor Beginn ein schriftliches Angebot. Ohne Ihre Zustimmung entstehen keine Kosten.</p>`,
  },
  {
    q: "Ist eine digitale Zusammenarbeit möglich?",
    a: `<p>Ja. Belege können digital übermittelt und in einer gängigen Cloud-Buchhaltungslösung verarbeitet werden, Auswertungen stehen Ihnen online zur Verfügung, und kürzere Abstimmungen finden gerne per Video statt. Für Finanzbesprechungen und wichtige Entscheidungen empfehlen wir dennoch regelmässig das persönliche Gespräch.</p>`,
  },
  {
    q: "Was geschieht im Erstgespräch?",
    a: `<p>Das Erstgespräch dauert rund 45 bis 60 Minuten und ist unverbindlich. Sie schildern Ihre Situation und Ihre Ziele, wir stellen Fragen – etwa zu Ihrem Rechnungswesen, Ihren Fristen und den Entscheidungen, die vor Ihnen liegen. Unterlagen müssen Sie dafür nicht vorbereiten.</p><p>Am Ende wissen Sie, ob und in welcher Form eine Zusammenarbeit sinnvoll wäre. Auf Wunsch erhalten Sie danach einen schriftlichen Vorschlag.</p>`,
  },
  {
    q: "Wie werden vertrauliche Informationen behandelt?",
    a: `<p>Vertraulichkeit ist Grundlage jeder Mandatsbeziehung und wird in der Mandatsvereinbarung schriftlich festgehalten. Zugang zu Ihren Unterlagen haben nur die Personen, die an Ihrem Mandat arbeiten. Dokumente werden über verschlüsselte Kanäle ausgetauscht, und Personendaten werden nach den Vorgaben des Schweizer Datenschutzgesetzes bearbeitet.</p>`,
  },
];

const ART1 = `
<p>Viele Geschäftsführer erhalten ihre Zahlen einmal im Jahr – mit dem Jahresabschluss, einige Monate nach Ende des Geschäftsjahres. Für die Steuererklärung reicht das. Für die Führung eines Unternehmens ist es zu spät. Wer regelmässig wenige, gut gewählte Kennzahlen betrachtet, erkennt Entwicklungen, solange noch Zeit zum Handeln bleibt.</p>
<p>Es geht dabei nicht um Dutzende Kennzahlen in einem bunten Dashboard. Für die meisten KMU genügen sechs bis acht Grössen, die monatlich oder quartalsweise aktualisiert und im Zusammenhang besprochen werden.</p>

<h2 id="liquiditaet">1. Liquidität und Liquiditätsvorschau</h2>
<p>Die wichtigste Zahl ist oft die einfachste: Wie viele flüssige Mittel stehen heute zur Verfügung – und wie viele werden es in drei, sechs und zwölf Monaten voraussichtlich sein? Der heutige Kontostand allein sagt wenig. Erst die Vorschau zeigt, ob Lohnzahlungen, Steuern, Mehrwertsteuer und Investitionen auch in schwächeren Monaten gedeckt sind.</p>

<h2 id="marge">2. Bruttomarge</h2>
<p>Die Bruttomarge zeigt, wie viel vom Umsatz nach Abzug der direkten Kosten – etwa Material, Waren oder Fremdleistungen – übrig bleibt. Sinkt sie über mehrere Perioden, kann das auf Preisdruck, gestiegene Einkaufspreise oder eine veränderte Auftragsstruktur hinweisen. Steigender Umsatz bei sinkender Marge ist ein Signal, das genauer betrachtet werden sollte.</p>

<h2 id="personal">3. Personalaufwand im Verhältnis zum Umsatz</h2>
<p>In Dienstleistungsunternehmen ist der Personalaufwand meist der grösste Kostenblock. Das Verhältnis zum Umsatz zeigt, ob Wachstum produktiv ist oder ob die Kosten schneller steigen als die Erträge. Besonders vor Neueinstellungen lohnt sich ein Blick auf diese Kennzahl.</p>

<h2 id="ebitda">4. Betriebsergebnis (EBITDA oder EBIT)</h2>
<p>Das Betriebsergebnis beschreibt, was das Kerngeschäft erwirtschaftet – vor Finanzierungs- und Steuereffekten. Es eignet sich gut für den Vergleich über mehrere Jahre und ist eine Grösse, die auch Banken und mögliche Käufer betrachten.</p>

<h2 id="debitoren">5. Debitorenlaufzeit</h2>
<p>Wie lange dauert es durchschnittlich, bis Kunden ihre Rechnungen bezahlen? Steigt die Debitorenlaufzeit, bindet das Liquidität – auch wenn der Umsatz gut ist. Eine konsequente Fakturierung und ein klares Mahnwesen sind oft die schnellste Massnahme zur Verbesserung der Liquidität.</p>

<h2 id="eigenkapital">6. Eigenkapitalquote</h2>
<p>Die Eigenkapitalquote zeigt, welcher Anteil des Vermögens mit eigenen Mitteln finanziert ist. Sie ist ein Hinweis auf die finanzielle Widerstandsfähigkeit und spielt bei Finanzierungsgesprächen eine wichtige Rolle.</p>

<h2 id="auftraege">7. Auftragsbestand oder Pipeline</h2>
<p>Die bisher genannten Zahlen blicken zurück. Der Auftragsbestand – oder bei Dienstleistern die gesicherte Auslastung – ist eine der wenigen Grössen, die nach vorne blicken. Zusammen mit der Liquiditätsvorschau ergibt sich daraus ein realistisches Bild der kommenden Monate.</p>

<h2 id="ueberblick">Im Überblick</h2>
<div class="table-scroll">
<table class="kpi-table">
  <caption class="sr-only">Übersicht der Kennzahlen mit Aussage und empfohlenem Rhythmus</caption>
  <thead><tr><th scope="col">Kennzahl</th><th scope="col">Was sie zeigt</th><th scope="col">Rhythmus</th></tr></thead>
  <tbody>
    <tr><td>Liquiditätsvorschau</td><td>Ob Verpflichtungen in den kommenden Monaten gedeckt sind</td><td>Monatlich</td></tr>
    <tr><td>Bruttomarge</td><td>Wie viel vom Umsatz nach direkten Kosten bleibt</td><td>Monatlich oder quartalsweise</td></tr>
    <tr><td>Personalaufwand / Umsatz</td><td>Ob Wachstum produktiv ist</td><td>Quartalsweise</td></tr>
    <tr><td>Betriebsergebnis</td><td>Ertragskraft des Kerngeschäfts</td><td>Quartalsweise</td></tr>
    <tr><td>Debitorenlaufzeit</td><td>Wie schnell Umsatz zu Liquidität wird</td><td>Monatlich</td></tr>
    <tr><td>Eigenkapitalquote</td><td>Finanzielle Widerstandsfähigkeit</td><td>Halbjährlich</td></tr>
    <tr><td>Auftragsbestand</td><td>Absehbare Auslastung</td><td>Monatlich</td></tr>
  </tbody>
</table>
</div>

<p class="pull">Eine Kennzahl ist erst dann nützlich, wenn klar ist, welche Entscheidung sie unterstützt.</p>

<h2 id="praxis">Wie Sie damit arbeiten</h2>
<p>Wählen Sie wenige Kennzahlen, die zu Ihrem Geschäftsmodell passen, und betrachten Sie sie regelmässig im Vergleich – mit dem Vorjahr, mit dem Budget und über mehrere Perioden. Einzelwerte sagen wenig; Entwicklungen sagen viel. Voraussetzung ist eine zeitnahe, saubere Buchhaltung: Kennzahlen sind nur so verlässlich wie die Daten, auf denen sie beruhen.</p>
`;

const ART2 = `
<p>Kaum eine Frage hören Treuhänder von Unternehmern häufiger: «Wir hatten ein gutes Jahr – warum ist das Konto trotzdem knapp?» Die Antwort liegt in einem Unterschied, der in der Praxis oft unterschätzt wird: Gewinn und Liquidität messen zwei verschiedene Dinge.</p>

<h2 id="unterschied">Zwei verschiedene Fragen</h2>
<p>Der <strong>Gewinn</strong> beantwortet die Frage, ob ein Unternehmen in einer Periode mehr erwirtschaftet als verbraucht hat. Er folgt den Regeln der Buchhaltung: Erträge werden erfasst, wenn eine Leistung erbracht ist, Aufwände, wenn sie wirtschaftlich anfallen.</p>
<p>Die <strong>Liquidität</strong> beantwortet die Frage, ob ein Unternehmen seine Rechnungen bezahlen kann. Sie folgt dem tatsächlichen Geldfluss: Entscheidend ist, wann Geld auf dem Konto eingeht und wann es abfliesst.</p>

<h2 id="gruende">Weshalb die beiden auseinanderlaufen</h2>
<h3>Offene Kundenrechnungen</h3>
<p>Ein Auftrag im Dezember erhöht den Gewinn des laufenden Jahres. Bezahlt der Kunde erst im Februar, fehlt das Geld bis dahin auf dem Konto.</p>
<h3>Lager und angefangene Arbeiten</h3>
<p>Material, das eingekauft, aber noch nicht verkauft ist, belastet die Liquidität sofort, den Gewinn aber erst später.</p>
<h3>Investitionen und Abschreibungen</h3>
<p>Eine Maschine wird beim Kauf bezahlt, im Gewinn aber über mehrere Jahre als Abschreibung verteilt. Im Jahr der Investition fliesst deutlich mehr Geld ab, als der Gewinn vermuten lässt.</p>
<h3>Rückzahlung von Krediten</h3>
<p>Zinsen sind Aufwand und schmälern den Gewinn. Die Rückzahlung des Kredits selbst ist kein Aufwand – sie verringert aber die Liquidität.</p>
<h3>Steuern und Abgaben</h3>
<p>Steuern auf den Gewinn eines Jahres werden häufig erst später fällig. Ein gutes Jahr kann deshalb im Folgejahr Liquidität binden.</p>

<h2 id="beispiel">Ein vereinfachtes Beispiel</h2>
<p>Ein Unternehmen weist einen Jahresgewinn von CHF 200’000 aus. Gleichzeitig steigen die offenen Kundenrechnungen, das Lager wird aufgestockt, eine Investition wird bezahlt und ein Kredit teilweise zurückgeführt. Die folgende Darstellung zeigt, wie sich daraus eine Abnahme der flüssigen Mittel ergeben kann.</p>
__WATERFALL__

<p class="pull">Gewinn zeigt, ob ein Geschäft wirtschaftlich trägt. Liquidität entscheidet, ob es den Weg dorthin übersteht.</p>

<h2 id="folgerung">Was daraus folgt</h2>
<ul>
  <li><strong>Liquidität planen, nicht nur messen:</strong> Eine rollierende Liquiditätsplanung über zwölf Monate macht Engpässe sichtbar, bevor sie entstehen.</li>
  <li><strong>Investitionen im Zeitpunkt prüfen:</strong> Dieselbe Investition kann je nach Zahlungszeitpunkt und Finanzierung unproblematisch oder belastend sein.</li>
  <li><strong>Umlaufvermögen steuern:</strong> Zahlungsfristen, Mahnwesen und Lagerbestände beeinflussen die Liquidität oft stärker als kurzfristige Kostensenkungen.</li>
  <li><strong>Steuern einplanen:</strong> Rückstellungen für Steuern sollten in der Liquiditätsplanung berücksichtigt werden, damit ein gutes Jahr nicht im Folgejahr zur Belastung wird.</li>
</ul>
`;

const ART3 = `
<p>Grössere Investitionen gehören zu den folgenreichsten Entscheidungen in einem KMU. Sie binden Kapital über Jahre, verändern Kostenstrukturen und prägen die Handlungsfähigkeit des Unternehmens. Die folgenden Fragen helfen, eine Investition strukturiert vorzubereiten – unabhängig davon, ob es um eine Maschine, eine Software, einen Standort oder eine Übernahme geht.</p>

<h2 id="zweck">1. Welches Problem löst die Investition?</h2>
<p>Geht es um zusätzliche Kapazität, um höhere Effizienz, um den Ersatz bestehender Anlagen oder um ein neues Geschäftsfeld? Je klarer der Zweck, desto besser lässt sich später beurteilen, ob die Investition ihr Ziel erreicht hat.</p>

<h2 id="kosten">2. Was kostet sie wirklich?</h2>
<p>Neben dem Kaufpreis fallen oft weitere Kosten an: Installation, Schulung, Unterhalt, Lizenzen, Versicherungen oder zusätzliche Mitarbeitende. Eine Betrachtung über die gesamte Nutzungsdauer ergibt ein realistischeres Bild als der Offertbetrag.</p>

<h2 id="zeitpunkt">3. Wann fliesst Geld ab – und wann zurück?</h2>
<p>Zwischen Zahlung und Nutzen liegen häufig Monate. In dieser Zeit muss das Unternehmen den laufenden Betrieb weiter finanzieren. Eine Liquiditätsplanung zeigt, ob die Reserve dafür ausreicht und ob ein anderer Zeitpunkt sinnvoller wäre.</p>

<h2 id="finanzierung">4. Wie wird finanziert?</h2>
<p>Eigenmittel, Bankkredit, Leasing oder eine Kombination: Jede Variante wirkt unterschiedlich auf Liquidität, Bilanz und Flexibilität. Eigenmittel sparen Zinsen, verringern aber die Reserve. Fremdfinanzierung schont die Reserve, schafft aber feste Verpflichtungen.</p>

<h2 id="szenarien">5. Was geschieht, wenn die Annahmen nicht eintreten?</h2>
<p>Was passiert, wenn der erwartete Umsatz später oder kleiner eintritt, die Kosten höher ausfallen oder die Zinsen steigen? Ein vorsichtiges Szenario ist kein Pessimismus, sondern eine Absicherung der Entscheidung.</p>

<h2 id="steuern">6. Welche buchhalterischen und steuerlichen Folgen hat sie?</h2>
<p>Investitionen werden in der Regel über ihre Nutzungsdauer abgeschrieben und beeinflussen damit Ergebnis und Steuerbelastung über mehrere Jahre. Wie sich eine bestimmte Investition konkret auswirkt, hängt von Art, Rechtsform, Kanton und Einzelfall ab – und sollte vor dem Entscheid geprüft werden, nicht danach.</p>

<h2 id="kapazitaet">7. Hat Ihr Unternehmen die Kapazität für die Umsetzung?</h2>
<p>Neben Geld benötigt eine Investition Aufmerksamkeit: Projektleitung, Einführung, Anpassung von Abläufen. Wenn die Organisation bereits ausgelastet ist, wird die Umsetzung leicht zur eigentlichen Engstelle.</p>

<h2 id="alternativen">8. Welche Alternativen gibt es?</h2>
<p>Eine schrittweise Umsetzung, eine Miet- oder Leasinglösung, eine Kooperation oder das bewusste Aufschieben können sinnvolle Alternativen sein. Wer Alternativen geprüft hat, entscheidet sicherer – auch wenn die ursprüngliche Variante am Ende die beste bleibt.</p>

<p class="pull">Eine gute Investitionsentscheidung beginnt nicht mit der Offerte, sondern mit den richtigen Fragen.</p>

<h2 id="werkzeug">Probieren Sie es aus</h2>
<p>Wie Zeitpunkt, Betrag und Finanzierung zusammenwirken, zeigt unser vereinfachtes <a href="__ROOT__#liquiditaet">Rechenbeispiel zur Liquidität</a> auf der Startseite. Es ersetzt keine individuelle Planung, macht aber die Zusammenhänge sichtbar.</p>
`;

export const ARTICLES = [
  {
    slug: "finanzkennzahlen-fuer-kmu",
    title: "Welche Finanzkennzahlen sollte ein KMU-Geschäftsführer regelmässig kennen?",
    seoTitle: "Finanzkennzahlen für KMU-Geschäftsführer",
    description: "Sieben Finanzkennzahlen, die KMU-Geschäftsführer regelmässig kennen sollten – von der Liquiditätsvorschau bis zur Debitorenlaufzeit. Verständlich erklärt.",
    category: "Unternehmensführung",
    read: "7 Min.",
    img: "buero-hell",
    teaser: "Nicht Dutzende Zahlen, sondern sieben gut gewählte Grössen – und weshalb ihre Entwicklung mehr aussagt als jeder Einzelwert.",
    body: ART1,
    toc: [
      ["liquiditaet", "Liquidität"],
      ["marge", "Bruttomarge"],
      ["personal", "Personalaufwand"],
      ["ebitda", "Betriebsergebnis"],
      ["debitoren", "Debitorenlaufzeit"],
      ["eigenkapital", "Eigenkapitalquote"],
      ["auftraege", "Auftragsbestand"],
      ["ueberblick", "Im Überblick"],
      ["praxis", "Wie Sie damit arbeiten"],
    ],
  },
  {
    slug: "liquiditaet-und-gewinn",
    title: "Weshalb Liquidität und Gewinn nicht dasselbe sind.",
    seoTitle: "Liquidität und Gewinn: der Unterschied",
    description: "Warum ein profitables KMU trotzdem knapp an Liquidität sein kann – mit einem vereinfachten Beispiel und praktischen Folgerungen für die Liquiditätsplanung.",
    category: "Liquiditätsplanung",
    read: "6 Min.",
    img: "fassade-weiss",
    teaser: "Ein gutes Geschäftsjahr und trotzdem ein knappes Konto? Fünf Gründe, weshalb Gewinn und Geldfluss auseinanderlaufen.",
    body: ART2,
    toc: [
      ["unterschied", "Zwei verschiedene Fragen"],
      ["gruende", "Weshalb sie auseinanderlaufen"],
      ["beispiel", "Ein vereinfachtes Beispiel"],
      ["folgerung", "Was daraus folgt"],
    ],
  },
  {
    slug: "fragen-vor-einer-investition",
    title: "Welche Fragen sollten Unternehmer vor einer grösseren Investition beantworten?",
    seoTitle: "Acht Fragen vor einer grösseren Investition",
    description: "Acht Fragen, die Unternehmer vor einer grösseren Investition klären sollten: Zweck, Gesamtkosten, Zeitpunkt, Finanzierung, Szenarien, Steuerfolgen und Alternativen.",
    category: "Investitionsplanung",
    read: "6 Min.",
    img: "glasfassade",
    teaser: "Vom Zweck bis zu den Alternativen: acht Fragen, die eine Investitionsentscheidung sicherer machen.",
    body: ART3,
    toc: [
      ["zweck", "Welches Problem löst sie?"],
      ["kosten", "Was kostet sie wirklich?"],
      ["zeitpunkt", "Wann fliesst Geld?"],
      ["finanzierung", "Wie wird finanziert?"],
      ["szenarien", "Was, wenn Annahmen nicht eintreten?"],
      ["steuern", "Buchhalterische und steuerliche Folgen"],
      ["kapazitaet", "Kapazität für die Umsetzung"],
      ["alternativen", "Alternativen"],
    ],
  },
];

export function waterfall() {
  // Gewinn 200, +Abschreibungen 60, −Debitoren 150, −Lager 60, −Investition 300, −Tilgung 50 = −300
  const steps = [
    ["Gewinn", 200, "total"],
    ["Abschreibungen", 60, "up"],
    ["Zunahme Debitoren", -150, "down"],
    ["Zunahme Lager", -60, "down"],
    ["Investition", -300, "down"],
    ["Kredittilgung", -50, "down"],
    ["Veränderung flüssige Mittel", -300, "result"],
  ];
  const W = 720, H = 340, top = 20, bottom = 270, left = 20;
  const max = 260, min = -320;
  const y = (v) => top + ((max - v) / (max - min)) * (bottom - top);
  const bw = 70, gap = (W - left * 2 - bw * steps.length) / (steps.length - 1);
  let run = 0;
  let bars = "";
  steps.forEach(([label, v, type], i) => {
    const x = left + i * (bw + gap);
    let from, to;
    if (type === "total") { from = 0; to = v; run = v; }
    else if (type === "result") { from = 0; to = run; }
    else { from = run; to = run + v; run = to; }
    const y1 = y(Math.max(from, to)), y2 = y(Math.min(from, to));
    const fill = type === "total" ? "#101F30" : type === "result" ? "#75664F" : v > 0 ? "#5B7A8C" : "#B4A38A";
    bars += `<rect x="${x}" y="${y1.toFixed(1)}" width="${bw}" height="${(y2 - y1).toFixed(1)}" fill="${fill}"/>`;
    const val = (v > 0 && type !== "result" ? "+" : "") + (type === "result" ? run : v);
    const ty = (v >= 0 && type !== "result") ? y1 - 6 : y2 + 14;
    bars += `<text x="${x + bw / 2}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="12" fill="#101F30" font-weight="600">${String(val).replace("-", "−")}</text>`;
    const words = label.split(" ");
    bars += `<text x="${x + bw / 2}" y="${bottom + 48}" text-anchor="middle" font-size="11" fill="#5B6168">${words.map((w, k) => `<tspan x="${x + bw / 2}" dy="${k ? 13 : 0}">${w}</tspan>`).join("")}</text>`;
    if (i < steps.length - 1 && type !== "result") {
      bars += `<line x1="${x + bw}" x2="${x + bw + gap}" y1="${y(run).toFixed(1)}" y2="${y(run).toFixed(1)}" stroke="#101F30" stroke-opacity=".35" stroke-dasharray="2 3"/>`;
    }
  });
  return `<figure class="cash-figure">
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="wf-t wf-d" font-family="Instrument Sans, Arial, sans-serif">
    <title id="wf-t">Vom Gewinn zur Veränderung der flüssigen Mittel</title>
    <desc id="wf-d">Gewinn 200’000 Franken, plus Abschreibungen 60’000, minus Zunahme Debitoren 150’000, minus Zunahme Lager 60’000, minus Investition 300’000, minus Kredittilgung 50’000. Ergebnis: Abnahme der flüssigen Mittel um 300’000 Franken.</desc>
    <line x1="${left}" x2="${W - left}" y1="${y(0)}" y2="${y(0)}" stroke="#101F30" stroke-opacity=".5"/>
    ${bars}
  </svg>
  <figcaption>Vereinfachtes, frei gewähltes Zahlenbeispiel in CHF 1’000. Steuern und weitere Positionen sind bewusst weggelassen.</figcaption>
</figure>`;
}
