# Gaea Investment Alliance – GitHub Pages

Vollständige deutschsprachige Website mit reinem HTML, CSS und JavaScript. Keine Installation, keine Laufzeitabhängigkeiten und kein Build erforderlich.

## Veröffentlichen

1. Das ZIP entpacken.
2. Den gesamten Inhalt des entpackten Ordners in das Repository `GaeaInvestmentAlliance.github.io` hochladen. `index.html` muss direkt im Repository-Stamm liegen.
3. Die Ordner `assets` und `artikel` mit ihren Dateien vollständig übernehmen. Auch `.nojekyll` gehört zum Projekt.
4. In GitHub unter **Settings → Pages → Build and deployment** die gewünschte Branch und **/(root)** auswählen.
5. Die Website verwendet die kanonische Domain `https://GaeaInvestmentAlliance.github.io/`.
6. Die Sitemap liegt unter `https://GaeaInvestmentAlliance.github.io/sitemap.xml`.

Die Domain `gaea-alliance.com` ist als externer Kontaktlink eingebunden. Es wird keine Weiterleitung und keine abweichende benutzerdefinierte Hostingdomain eingerichtet.

## Kontaktkanäle ergänzen

In `assets/config.js` sind die Kontaktangaben zentral vorbereitet:

```js
window.GAEA_CONTACT = Object.freeze({
  website: 'https://gaea-alliance.com',
  email: '',
  x: '',
  facebook: '',
  instagram: ''
});
```

Tragen Sie später eine bestätigte E-Mail-Adresse und vollständige Profiladressen mit `https://` ein. Solange die Werte leer sind, erscheinen ehrliche Statushinweise. Es gibt keine erfundenen E-Mail-Adressen, keine allgemeinen Plattformlinks und keinen vorgetäuschten Formularversand.

Die E-Mail-Angabe im Impressum und gegebenenfalls weitere Anbieterinformationen sind separat in `impressum.html` und `datenschutz.html` zu ergänzen. Die rechtlich vertretungsberechtigte Person wurde nicht bereitgestellt. Der Gründername wird nicht automatisch als Vertretungsberechtigung ausgegeben.

## Seiten und Inhalte

- `index.html` – Startseite
- `ueber-uns.html` – Geschichte, Werte und Entwicklung
- `journal.html` – Artikelsammlung mit Suche und Themenfiltern
- `artikel/` – sechs vollständige Artikel mit jeweils über 1.000 deutschen Wörtern
- `dokumente.html` – Originaldokument, Datenübersicht und sachliche Einordnung
- `faq.html` – 30 Fragen und Antworten mit Suche, Kategorien und Sammelöffnung
- `kontakt.html` – Anschrift, Website und vorbereitete Kontaktkanäle
- `impressum.html`, `datenschutz.html`, `404.html`
- `sitemap.xml`, `robots.txt`

Alle sechs Artikeltitel und sämtliche FAQ-Fragen und FAQ-Antworten enthalten die vollständige Bezeichnung **Gaea Investment Alliance**. Die Artikeltexte sind bereits im HTML enthalten und benötigen JavaScript nicht, um lesbar oder indexierbar zu sein.

`assets/content.json` enthält eine redaktionelle Referenz der Texte. Die ausgelieferten HTML-Seiten sind die unmittelbar angezeigten Inhalte. Eine Änderung dieser JSON-Datei allein verändert die Website nicht. Bearbeiten Sie bei manuellen Aktualisierungen das betreffende HTML und passen Sie gegebenenfalls dessen Metadaten und strukturierte Daten an.

## Gestaltung und Bedienung

Tiefes Marineblau, warmes Elfenbein, Goldakzente und große Serifentypografie bilden die gemeinsame Gestaltung. Enthalten sind gestaffelte Einblendungen beim Scrollen, eine ruhige Bildbewegung im ersten Bildschirm, eine laufende Themenzeile, Hover-Effekte, eine Leseleiste und ein Zurück-nach-oben-Schalter.

Die Website berücksichtigt reduzierte Bewegungen über `prefers-reduced-motion`. Das mobile Menü ist per Tastatur bedienbar und mit Escape schließbar. FAQ-Antworten funktionieren über native HTML-Details auch ohne JavaScript. Es werden keine externen Schriftdateien oder Analysewerkzeuge geladen.

## Bilder und Dokumente

`assets/images/logo.png` ist das unveränderte bereitgestellte Logo und zugleich das Favicon.

`assets/images/markenwelten.png` enthält drei erzeugte Markenvisualisierungen: Gebäudefassade, Empfang und Geschäftsausstattung. Die Website zeigt die jeweiligen Bereiche über CSS-Ausschnitte. Die Darstellungen sind keine dokumentarischen Aufnahmen tatsächlicher Räume.

`assets/docs/gaea-msb.pdf` ist die unverändert übernommene Originaldatei. Die Vorschaudatei ist direkt aus diesem PDF gerendert. Eine MSB-Registrierung wird nicht als Investmentlizenz, Sicherheitsgarantie oder behördliche Empfehlung dargestellt. Eine unabhängige aktuelle Registerverifikation wurde nicht vorgenommen.

## Suchmaschinen

Jede reguläre Seite enthält einen eigenen deutschen Titel und eine Beschreibung mit vollständigem Unternehmensnamen, Canonical, Sprachangaben, Robots-Metadaten, Open-Graph- und Social-Metadaten sowie strukturierte Daten. Die Artikelseiten enthalten `BlogPosting` und Breadcrumbs; die FAQ-Seite enthält `FAQPage` mit allen 30 Antworten.

Die Sitemap enthält 14 indexierbare Seiten. Die Fehlerseite ist bewusst `noindex`. Suchmaschinen entscheiden selbst über Aufnahme und Darstellungsformen; strukturierte Daten garantieren keine besondere Ergebnisanzeige.

## Prüfstand

Die Artikellängen betragen ausschließlich für die eigentlichen Textabsätze: 1.112, 1.134, 1.111, 1.144, 1.153 und 1.129 Wörter.

Geprüft wurden die regulären Seiten, interne Ziele und Anker, lokale Dateien, die SEO- und JSON-LD-Struktur, FAQ-Anzahl und Markennamen, Sitemap und unveränderte Originaldateien. Im Desktopbrowser wurden Startseite, Dokumentenvorschau, Kontaktzustände, FAQ-Suche und Sammelöffnung sowie Artikelfilter und Artikelnavigation geprüft. Responsive CSS für schmale Displays ist vorhanden; eine echte mobile Browser- oder Geräteprüfung war in dieser Umgebung nicht verfügbar.
