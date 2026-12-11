# Auremont Treuhand – Konzeptwebsite

Fiktives Websitekonzept von **Peakvio** für die Schweizer Treuhandbranche.
Auremont Treuhand bietet keine tatsächlichen Treuhanddienstleistungen an. Alle Seiten sind mit `noindex, nofollow` gekennzeichnet.

## Veröffentlichen (GitHub Pages oder jedes statische Hosting)

Den Inhalt dieses Ordners unverändert hochladen, ohne die Verzeichnisse `tools/` und ohne Build-Schritt.
Alle Pfade sind relativ, deshalb funktioniert die Website sowohl unter `benutzer.github.io/` als auch unter `benutzer.github.io/repository/`.

- GitHub Pages: Repository anlegen, Dateien pushen, unter *Settings → Pages* den Branch `main` und den Ordner `/ (root)` wählen.
- `404.html` bestimmt seinen Basispfad zur Laufzeit, damit Assets auch auf Unterpfaden laden.
- `.nojekyll` ist vorhanden, damit GitHub Pages die Dateien unverändert ausliefert.

Lokale Vorschau: `python3 -m http.server` im Projektordner, dann `http://localhost:8000` öffnen.

## Seiten bearbeiten

Die HTML-Dateien werden aus `tools/` erzeugt. Texte in `tools/pages/*.mjs` ändern, danach:

```
node tools/build.mjs
```

| Datei | Inhalt |
| --- | --- |
| `tools/lib.mjs` | Layout, Navigation, Footer, Konzepthinweis, Peakvio-Bereich, Bildverzeichnis mit Alt-Texten |
| `tools/pages/home.mjs` | Startseite (13 Abschnitte), Mandatsmodelle, Beratungsansatz, Liquiditätsrechner |
| `tools/pages/services.mjs` | Leistungsübersicht und fünf Leistungsseiten |
| `tools/pages/other.mjs` | Über Auremont, Mandatsbeispiele, Insights, Karriere, Kontakt, Impressum, Datenschutz, 404 |
| `tools/pages/data.mjs` | Mandatssituationen, FAQ und die drei Fachartikel |
| `assets/css/main.css` | Designsystem |
| `assets/js/main.js` | Navigation, Scroll-Phasen, Tabs, Liquiditätsrechner, Demo-Formular (ohne Abhängigkeiten) |

## Seitenstruktur

```
/                                        Startseite
/leistungen/                             Leistungen und Mandatsmodelle
/leistungen/treuhand-rechnungswesen/
/leistungen/steuern-steuerplanung/
/leistungen/lohnadministration/
/leistungen/unternehmensberatung/
/leistungen/externe-cfo-dienstleistungen/
/ueber-auremont/
/mandatsbeispiele/
/insights/  (+ 3 Fachartikel)
/karriere/
/kontakt/
/impressum/
/datenschutz/
```

## Designsystem

- Farben: Midnight Navy `#101F30`, Warm Ivory `#F6F4EF`, Champagne `#B4A38A`, Graphite `#343A40`, Pure White `#FFFFFF`.
  Für Champagner-Text auf hellem Grund wird die dunklere Variante `#75664F` verwendet (Kontrast AA).
- Schriften (lokal, SIL Open Font License): **Newsreader** (Editorial-Serif, variable Optical Size) und **Instrument Sans**.
- Logo: Da dem Briefing keine Logodatei beilag, wurde eine reduzierte, flache Bildmarke entwickelt (Berg-Chevron über Horizontlinie, innerer Chevron in Champagner) plus Wortmarke. Sie ist als SVG in `tools/lib.mjs` (`MARK`) und als `assets/img/favicon.svg` hinterlegt und lässt sich durch das offizielle Logo ersetzen.
- Peakvio-Logo: Es lag kein Asset vor, deshalb wird eine Textmarke verwendet (`.pv-logo` im Peakvio-Bereich).

## Bildassets

Alle Bilder sind lokal als WebP in 1000 und 2000 px Breite abgelegt (`srcset`). Quelle: Unsplash (Unsplash-Lizenz).

| Datei | Motiv | Einsatz | Unsplash-ID |
| --- | --- | --- | --- |
| `hero-architektur` | Moderne Architektur aus hellem Stein und Glas vor Himmel | Hero Startseite | 1487958449943-2429e8be8625 |
| `fassade-weiss` | Helle, kubisch gegliederte Fassade (Hochformat) | Über Auremont, Artikel | 1479839672679-a46483c0e7c8 |
| `beratungsraum` | Besprechungsraum mit Holztisch und Stadtblick | Persönliche Betreuung, Über Auremont | 1517502884422-41eaead166d4 |
| `korridor` | Offener Arbeitsraum mit Glasfront und Stahlprofilen | Treuhand und Rechnungswesen, Karriere | 1497366811353-6870744d04b2 |
| `buero-hell` | Langer Korridor mit dunkelblauen Wänden | Lohnadministration, Artikel | 1497366216548-37526070297c |
| `glasfassade` | Dunkle Glasfassaden aus der Froschperspektive | Externe CFO, Mandatsbeispiele, Artikel | 1511818966892-d7d671e672a2 |
| `planung` | Hände an grossformatigen Plänen | Unternehmensberatung, Mandatssituation Investition | 1503387762-592deb58ef4e |
| `lounge` | Heller Raum mit Sesseln und Holzeinbauten | Steuern und Steuerplanung | 1524758631624-e2822e304c36 |
| `gipfel` | Person auf Grat mit Blick auf Alpengipfel | Leistungsübersicht | 1491555103944-7c647fd857e6 |
| `alpen-nebel` | Walliser Gipfel über Nebelmeer im Abendlicht | Abschluss Startseite | 1506905925346-21bda4d32df4 |
| `tal` | Schweizer Bergtal mit Holzhäusern und Wasserfall | Mandatssituation Nachfolge, Über Auremont | 1530122037265-a5f1f91d3b99 |
| `arbeitstisch` | Besprechung an Holztisch (illustratives Konzeptbild) | Mandatssituation Wachstum | 1521737604893-d14cc237f11d |
| `buero` | Team am langen Holztisch (illustratives Konzeptbild) | Karriere-Abschnitt | 1568992687947-868a62a9f521 |

Wünschenswerte Ergänzungen für eine Weiterentwicklung (eigene Fotoproduktion):
1. Hero: Zürcher Geschäftshaus aus Naturstein, frühes Morgenlicht, Limmat oder See im Hintergrund angeschnitten, Querformat 3:2, ruhige Fläche links.
2. Beratungsraum: Eichentisch, zwei Stühle, Unterlagen, Fensterlicht von links, Blick auf Altstadtdächer, keine Personen.
3. Detailaufnahmen: Füllfederhalter auf Jahresabschluss, Messingtürgriff, Natursteintreppe, für redaktionelle Zwischenbilder.

## Qualitätssicherung

Geprüft mit Playwright (Chromium) bei 1440 px und 390 px: keine Konsolenfehler, keine horizontalen Überläufe, keine defekten internen Links oder Anker.
axe-core (WCAG 2.0/2.1/2.2 A und AA, Best Practices): keine Verstösse auf den geprüften Seiten.
Animationen respektieren `prefers-reduced-motion`. Kontaktformular und Liquiditätsrechner übermitteln und speichern keine Daten.
