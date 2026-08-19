# DealAdler.de – Analyse & Optimierung

Stand: 18.08.2026 · Basis: die 11 hochgeladenen Dateien (Dateinamen waren vertauscht, Zuordnung nach Inhalt)

## Zuordnung der Uploads

| Dateiname im Upload | Tatsächlicher Inhalt |
|---|---|
| README.md | .gitignore |
| page.js | README.md |
| page (1).js | app/datenschutz/page.js |
| layout.js | app/page.js (Variante A) |
| page (2).js | app/globals.css |
| convert-scraper-to-deals.js | app/impressum/page.js |
| deals.json | app/layout.js |
| fix-json.js | app/page.js (Variante B, Duplikat) |
| package-lock.json | components/DealCard.jsx |
| package.json | scripts/convert-scraper-to-deals.js |
| scraper-output.json | data/deals.json (bereits konvertiert) |

Echte `package.json`, `package-lock.json` und `next.config` fehlten komplett.

---

## Kritisch – Geld und Recht

### 1. Affiliate-Links zeigen auf amazon.com, Tag ist amazon.de
Alle Links: `amazon.com/dp/...?tag=klarblickhome-21`. Ein Tag mit Suffix `-21` gehört zum
**deutschen** Partnerprogramm. Auf amazon.com wird er nicht erkannt → **keine Provision**,
egal wie viele Klicks. Der Converter setzt Links jetzt auf `amazon.de`.

**Zu prüfen:** ASINs unterscheiden sich zwischen Marktplätzen. Jede der 7 ASINs einmal manuell
auf amazon.de aufrufen. Preise sind derzeit US-Dollar-Werte, werden aber als € gerendert
(103,73 € für den Cosori ist der USD-Preis). Der Scraper muss auf amazon.de umgestellt werden.

### 2. Impressum und Datenschutz sind Platzhalter
„Max Mustermann, Musterstraße 1, Berlin" auf einer kommerziellen Website mit Werbelinks ist in
Deutschland ein klassischer Abmahngrund (§ 5 DDG). Beides ist jetzt als vollständiges Gerüst
angelegt, die Pflichtfelder sind mit `[...]` und `TODO` markiert.

### 3. Werbekennzeichnung fehlte
Amazon-Partner müssen den Provisionshinweis sichtbar platzieren, Werbelinks müssen als solche
erkennbar sein. Ergänzt: Hinweis im Footer, Preis-Stand-Datum, `rel="sponsored nofollow"` an
allen Deal-Links.

### 4. `deal.price.toFixed(2)` ohne Prüfung
Ist `price` `null` oder fehlt, crasht die ganze Seite (Server-Render-Fehler, nicht nur die Karte).
Jetzt abgesichert; Deals ohne Preis zeigen „Preis im Shop prüfen".

---

## Funktional

### 5. Kategorie-Filter war reine Deko
Die Buttons hatten kein `onClick` und die Seite war eine Server Component – Klicken tat nichts.
Jetzt: `components/DealList.jsx` als Client Component mit funktionierendem Filter, Suchfeld,
Sortierung (Rabatt, Preis, Bewertung) und Leerzustand. Die Daten bleiben statisch im Build,
also kein Performance-Verlust.

### 6. Converter zerstörte deutsche Texte
`replace(/[^\x20-\x7E]/g, '')` löscht ä, ö, ü, ß, €, °, – aus Titel und Beschreibung.
Für eine deutsche Seite fatal („Küchenmaschine" → „Kchenmaschine"). Ersetzt durch
Steuerzeichen-Filter, der Umlaute erhält.

### 7. Converter setzte alles auf „Allgemein"
`category: 'Allgemein'` war hart codiert, obwohl die Daten „Haushalt" enthalten – der Filter wäre
also selbst mit Funktion sinnlos gewesen. Jetzt Keyword-Mapping über den Titel mit Fallback.

### 8. `JSON.parse` mit Silent-Repair-Fallback
Bei ungültigem JSON wurden Zeichen entfernt und erneut geparst – das erzeugt still verfälschte
Daten. Jetzt: sauberer Abbruch mit Exit-Code 1, damit ein Deploy nicht mit Müll durchläuft.

### 9. Keine Deduplizierung, IDs über Index
`id: index + 1` bedeutet: bei jedem Scraper-Lauf zeigen die IDs auf andere Produkte. Jetzt ist die
ASIN die ID, Duplikate werden übersprungen.

### 10. Zwei konkurrierende page.js
Zwei fast identische HomePage-Varianten im Projekt – eine muss weg, sonst driften sie auseinander.

---

## Performance

### 11. `<img>` statt `next/image`
Amazon-Bilder wurden ungeoptimiert und ohne Größenangabe geladen → Layout Shift (CLS) und
schlechter LCP. Jetzt `next/image` mit `width`/`height`, AVIF/WebP, `priority` für die ersten drei
Karten und `remotePatterns` in `next.config.mjs`.

Die Bild-URLs enden auf `_AC_UY218_` – das sind 218px-Thumbnails, die in einer 280px-Karte
unscharf wirken. Im Scraper auf `_AC_UY400_` umstellen.

### 12. Kein Sitemap, keine robots.txt, keine OG-Tags
Ergänzt: `app/sitemap.js`, `app/robots.js`, vollständige Metadaten mit `metadataBase`,
Canonical, OpenGraph, Title-Template. Rechtsseiten auf `noindex`.

---

## Darstellung & Barrierefreiheit

### 13. Preise im US-Format
`103.73 €` statt `103,73 €`. Jetzt durchgängig `Intl.NumberFormat('de-DE')`, auch bei
Bewertungszahlen (21.336).

### 14. Rabatt-Badge war unerreichbar
`oldPrice` ist in allen Datensätzen `null` – das Badge und der Streichpreis konnten nie erscheinen.
Der Scraper muss den Listenpreis mitliefern; bis dahin ist die Sortierung „Höchster Rabatt"
wirkungslos. Das Badge sitzt jetzt auf dem Bild statt in der Preiszeile.

### 15. Kleinere A11y-Punkte
Ergänzt: Skip-Link, sichtbare Fokus-Ringe, `aria-pressed` an den Filtern, `aria-live` an der
Trefferzahl, Kontext im Link-Text („Zum Angebot für …"), `prefers-reduced-motion`,
`article`-Semantik für Karten. Hover-Transform wird bei reduzierter Bewegung deaktiviert.

### 16. CSS aufgeräumt
Design-Tokens als CSS-Variablen, `line-clamp` zusätzlich zur `-webkit-`-Variante,
`font: inherit` an Button und Input, `#f59e0b` beim Rating auf `#b45309` angehoben
(Kontrast war unter 3:1).

---

## Offene Punkte für dich

1. ASINs auf amazon.de verifizieren, Scraper auf den DE-Marktplatz umstellen
2. `oldPrice` (Listenpreis) mitscrapen – ohne den funktioniert das ganze „Deal"-Versprechen nicht
3. Impressum/Datenschutz mit echten Daten füllen
4. Beschreibungen sind englisch („PFAS-Free Ceramic Coating, 450°F") – für eine deutsche Seite
   übersetzen oder eigene Texte schreiben
5. Bei GA4: Consent-Banner nach § 25 TDDDG, Skripte erst nach Einwilligung
6. Amazon-Partnerprogramm erlaubt kein dauerhaftes Speichern von Preisen und Bewertungen
   (nur ~24 h) – bei täglichem Rebuild unkritisch, sollte aber im Cron abgesichert sein

---

# Nachtrag 18.08.2026 – Rechercheergebnisse

## ASIN-Prüfung: Befund bestätigt

| Produkt | US-ASIN | Situation auf amazon.de |
|---|---|---|
| Cosori TurboBlaze 6 Qt | B0C33CHG99 | existiert dort **nicht**; DE-Listing hat ASIN `B0DJ6ZPS3Y` |
| Ninja DZ201 Foodi 8 Quart | B089TQWJKK | US-Modell wird in DE **nicht verkauft**; EU-Pendant ist AF300EU / DZ300EU (`B0F4KKZ7HH`) |
| Cosori Dual 9QT, Dash, Cuisinart, Chefman, Bagotte | — | US-Marken bzw. US-Modelle, DE-Verfügbarkeit unklar bis unwahrscheinlich |

Die ASINs waren also nicht nur „vielleicht anders", sie sind größtenteils ungültig. Ein bloßes
Umschreiben der Domain von `.com` auf `.de` hätte kaputte Links oder falsche Produkte ergeben.
Deshalb ist der Scraper-Pfad ersetzt worden durch eine gepflegte Quelldatei mit Statusfeld.

## PA-API ist abgeschaltet

Die Product Advertising API 5.0 wurde am **15.05.2026** eingestellt. Nachfolger ist die
**Creators API**. Ein PA-API-Client wäre also Arbeit für eine tote Schnittstelle gewesen.

## Preisanzeige ist derzeit nicht erlaubt

Zwei Regeln greifen zusammen:

1. Preisangaben dürfen max. 24 h zwischengespeichert werden und müssen aus der API kommen
2. Die Creators API setzt **10 qualifizierte Verkäufe in den letzten 30 Tagen** voraus

Ergebnis: bis zu den ersten Verkäufen darf die Seite keine Preise zeigen. Das war der einzige
richtige Anlass, das Konzept anzupassen – aus „Deal-Seite mit Rabatt-Badges" wird zunächst eine
kuratierte Empfehlungsseite. Details und Startreihenfolge in `COMPLIANCE.md`.

## Was daraus im Code geworden ist

| Änderung | Datei |
|---|---|
| Preis-Freigabe an API-Quelle und 24-h-Grenze gebunden, serverseitig berechnet | `lib/site.js`, `app/page.js` |
| Karte zeigt „Preis bei Amazon ansehen" statt eines gespeicherten Preises | `components/DealCard.jsx` |
| Sortierung nach Rabatt/Preis nur sichtbar, wenn Preise sichtbar sind | `components/DealList.jsx` |
| Pflegedatei mit `status: ready / recherche` statt Scraper-Import | `data/deals.source.json` |
| Build-Skript verweigert Preisfelder in der Quelldatei | `scripts/build-deals.js` |
| Prüfskript blockt Deploy bei falschem Marktplatz, falschem Tag, veralteten Preisen, offenen Rechtsplatzhaltern | `scripts/validate.js` |
| 404-Seite, `.env.example` | `app/not-found.js`, `.env.example` |

Der Konsistenz-Check (Import-Pfade, Client/Server-Grenzen, CSS-Klassen, Datenfelder) läuft
sauber durch. Ein echtes `next build` war hier nicht möglich, weil die Umgebung keinen
Netzwerkzugang für `npm install` hat.

---

# Nachtrag 2: Rechtsseiten scharf gestellt

## Fehler im Live-Impressum: TMG existiert nicht mehr

Das hochgeladene Screenshot-Impressum verweist auf „Angaben gem. § 5 TMG" und auf „§ 7 Abs. 1 TMG".
Das Telemediengesetz ist am **14.05.2024** außer Kraft getreten; die Impressumspflicht steht seitdem
in **§ 5 DDG** (Digitale-Dienste-Gesetz), die Haftungsregel in § 7 Abs. 1 DDG. Parallel wurde das
TTDSG in **TDDDG** umbenannt (relevant für § 25 bei Cookies).

Inhaltlich ändert sich nichts, aber der Verweis auf eine nicht mehr existente Norm kann als
irreführend und damit angreifbar eingestuft werden – also genau das Risiko, das ein Impressum
ausschließen soll. Beides ist korrigiert, und `npm run check` schlägt jetzt Alarm, sobald „TMG"
oder „TTDSG" wieder in einer Rechtsseite auftaucht.

## Eingetragene Daten

Philipp Kriete, Brümmerhoferweg 9, 27404 Zeven · kontakt@dealadler.de

Bewusst **nicht** übernommen:

- **Telefonnummer:** nach EuGH- und BGH-Rechtsprechung keine Pflichtangabe, wenn eine schnelle
  elektronische Kontaktaufnahme möglich ist. E-Mail genügt.
- **USt-IdNr.:** nur anzugeben, „soweit vorhanden". Der Abschnitt ist entfernt statt leer zu bleiben.

Ergänzt gegenüber der Live-Version: Kontaktaufnahme per E-Mail (Art. 6 DSGVO), Betroffenenrechte,
zuständige Aufsichtsbehörde (Niedersachsen), Hosting-Abschnitt zu Vercel mit US-Übermittlung.

## Offene Entscheidung: www oder nicht

Das Live-Impressum nennt `www.dealadler.de`, `lib/site.js`, Sitemap und Canonical verwenden
`https://dealadler.de`. Beide Varianten parallel erreichbar ohne Weiterleitung bedeutet doppelten
Index und verteilte Signale. Eine Variante festlegen, die andere in Vercel per Redirect darauf
zeigen lassen, und `SITE_URL` entsprechend setzen.

## Hinweis zur Codebasis

Die Live-Seite war bei den Rechtsseiten weiter als die hochgeladenen Dateien (dort standen noch
„Max Mustermann"-Platzhalter). Vor dem nächsten Deploy prüfen, welcher Stand im Repository liegt,
damit die neue Version die bereits gepflegten Inhalte nicht überschreibt.

---

# Nachtrag 3: zehn Schritte umgesetzt

1. **ASIN-Recherche abgeschlossen.** Zwei weitere amazon.de-Produkte verifiziert: Cosori Dual
   Blaze TwinFry (`B0DJH7TPFY`) und Roborock Q7 M5 (`B0DT4FJJXM`). Letzteres gibt der Seite eine
   zweite Kategorie. Die drei US-Marken Dash, Chefman und Cuisinart sind gestrichen und mit
   Begründung in `_gestrichen` dokumentiert.
2. **SITE_URL zentralisiert.** Die Konstante stand dreifach in `layout.js`, `sitemap.js` und
   `robots.js` – bei einem Domainwechsel wären zwei davon stehen geblieben. Jetzt einzige Quelle:
   `lib/site.js`.
3. **robots.txt-Konflikt behoben.** Impressum und Datenschutz standen auf `Disallow`. Was per
   robots.txt gesperrt ist, kann Google nicht crawlen und damit auch das `noindex` im Head nicht
   lesen – die Seiten wären womöglich trotzdem im Index gelandet. Disallow entfernt, `noindex`
   bleibt.
4. **`npm run add`** legt aus einer amazon.de-URL einen Entwurf an, prüft den Marktplatz, weist
   Duplikate ab und verweigert gestrichene ASINs.
5. **Favicon und OG-Bild.** `app/icon.svg` als Adler-Marke, `opengraph-image.js` erzeugt das
   Vorschaubild zur Laufzeit über `next/og` – kein Bildasset im Repository nötig.
6. **Ratgeber angelegt.** `/ratgeber/heissluftfritteuse-kaufen`, rund 900 Wörter eigener Text.
   Bewusst ohne jede Preisangabe, auch ohne „ab ca."-Formulierungen – der Konsistenz-Check sucht
   im Ratgeber-Verzeichnis aktiv nach Eurobeträgen.
7. **Strukturierte Daten.** WebSite-Schema im Layout, Article- und BreadcrumbList-Schema im
   Ratgeber. Bewusst **kein** Product-Schema: ohne gültige Preisangabe wäre es unvollständig, und
   Produktmarkup für fremde Angebote gilt als Spam-Risiko.
8. **Affiliate-Kennzeichnung vereinheitlicht.** `AffiliateLink.jsx` setzt `rel="sponsored nofollow
   noopener noreferrer"`, ein Sternchen und einen Screenreader-Hinweis an einer Stelle. Der
   Konsistenz-Check schlägt an, sobald irgendwo ein amazon.de-Link ohne `sponsored` auftaucht.
9. **Filterzeile** erscheint nur, wenn es mehr als eine Kategorie gibt – vorher war sie bei einer
   Kategorie eine Attrappe mit einem einzigen Knopf.
10. **Tests.** `npm test` prüft die Preisregel mit 8 Fällen, darunter die 24-Stunden-Grenze exakt
    auf der Sekunde, Zeitstempel aus der Zukunft und falsche Datenquellen. Ausgeführt: 8 von 8.

---

# Nachtrag 4: zweite Analyserunde, 20 Aufgaben

## Zwei Sachfehler korrigiert

**1. Die Verkaufszahlen.** Du hast 3 gesagt, ich hatte 10 recherchiert – beides stimmt, es sind
zwei getrennte Tore. 3 qualifizierte Verkäufe in 180 Tagen entscheiden über die Existenz des
Kontos, 10 in 30 Tagen über den API-Zugang. Der wichtigere Fund steckt im Kleingedruckten der
Kontoprüfung: Amazon sieht sich die Seite manuell an und verlangt „starke Originalinhalte",
Faustregel **zehn Beiträge**. Eine Seite aus vier Produktkarten fällt durch, selbst mit drei
Verkäufen. Damit ist Inhalt keine Marketingfrage, sondern Zulassungsvoraussetzung – und der
Schwerpunkt dieser Runde hat sich entsprechend verschoben.

**2. Bewertungen waren derselbe Regelbruch wie Preise.** Sternebewertungen und Rezensionszahlen
sind ebenfalls Produktwerbungsinhalte und unterliegen derselben 24-Stunden-Regel. Ich hatte sie in
`deals.json` mitgeschleppt und in der Karte angezeigt. Beides entfernt, die Prüfung bricht jetzt
ab, wenn die Felder gefüllt sind.

## Was mir am eigenen Code aufgefallen ist

- **Der Tag stand an vier Stellen.** `lib/site.js`, `build-deals.cjs`, `AffiliateLink.jsx` und die
  Validierung hatten jeweils eigene Fallbacks auf `klarblickhome-21`. Genau der Fehler, den ich
  eine Runde vorher bei `SITE_URL` behoben hatte. Jetzt: `site.config.json` als einzige Quelle,
  von ESM-Modulen und CJS-Skripten gleichermaßen gelesen.
- **Die Preisregel war nicht sauber testbar.** Sie las die Umgebungsvariable beim Import, weshalb
  die Tests mit Cache-Busting am dynamischen Import arbeiten mussten. Die Logik sitzt jetzt in
  `lib/rules.js` – reine Funktionen, keine Imports, keine Umgebungsvariablen. Nebeneffekt: die
  Rabattrechnung war dreifach implementiert (Karte, Liste, Startseite) und ist jetzt einmal da.
- **Die Navigation zeigte auf einen einzelnen Ratgeber.** Beim zweiten Beitrag wäre sie falsch
  gewesen. Es gibt jetzt eine Übersichtsseite unter `/ratgeber`.
- **`robots.js`, `sitemap.js` und `layout.js`** hatten je eine eigene Kopie der Domain.
- **Sortier-State konnte ins Leere zeigen.** Wird die Preisanzeige aktiviert oder deaktiviert,
  ändert sich die Liste der Sortieroptionen; ein gespeicherter Wert wie `discount` hätte danach auf
  eine nicht mehr existierende Option verwiesen. Jetzt mit Fallback abgesichert.
- **Ein `<span />` als Layout-Krücke** in der Filterzeile ist durch eine CSS-Klasse ersetzt.
- **`X-Frame-Options`** ist veraltet und durch `Content-Security-Policy: frame-ancestors` ersetzt,
  dazu eine `Permissions-Policy`.

## Neu für das Ziel „passive Einnahmen"

- **Tracking-IDs je Platzierung.** `amazonLink(asin, placement)` erlaubt getrennte IDs für
  Produktkarten, Ratgeber-Textlinks und künftige Toplisten. Ohne getrennte IDs zeigen die
  PartnerNet-Berichte nur eine Summe, und Optimierung wäre Raten. Solange überall dieselbe ID
  steht, warnt `npm run check`.
- **Zwei weitere Ratgeber** (Fritteuse gegen Backofen, Saugroboter), damit auch die Kategorie
  Reinigung Inhalt hat und die Beiträge sich gegenseitig verlinken.
- **Transparenzseite** mit Auswahlkriterien und offengelegtem Interessenkonflikt. Hilft bei der
  manuellen Amazon-Prüfung und bei der Glaubwürdigkeit.
- **Redaktionsplan** für die Beiträge 4 bis 10, sortiert nach Nutzen statt Aufwand. Zwei Themen
  zielen bewusst auf Verbrauchsteile und Zubehör – wiederkehrender Bedarf statt Einmalkauf.

## Neue automatische Prüfungen

| Prüfung | Verhindert |
|---|---|
| Ratgeber-Slug ohne Ordner | Sitemap und Navigation zeigen auf 404 |
| Ordner ohne Registry-Eintrag | Seite existiert, wird aber nie verlinkt |
| Inline-ASIN nicht in `deals.json` | Werbelink auf ein gestrichenes oder nicht verfügbares Produkt |
| Interner Link ohne Route | tote Links nach Umbauten |
| Eurobetrag im Ratgeber-Text | Preisangabe außerhalb der Karten – derselbe Regelbruch |
| Tag nicht in der Config | Link mit fremdem oder vertipptem Tag, also ohne Provision |
| Alle Platzierungen mit gleicher ID | Attribution unmöglich (Hinweis, kein Abbruch) |
| Gefüllte Bewertungsfelder | 24-Stunden-Regel |

Alle gegengetestet: jede Prüfung wurde einmal absichtlich gebrochen und hat angeschlagen.

## Zahlen

17 Tests grün. `npm run check` bestanden mit 4 Produkten und 3 Ratgebern. Konsistenz-Check sauber
über 22 Dateien. 8 Routen: Start, Ratgeber-Übersicht, 3 Beiträge, Transparenz, Impressum,
Datenschutz.

---

# Nachtrag 5: eBay eingebaut

EPN-Konto und Campaign IDs liegen vor, also ist der Code jetzt anbieterunabhängig.

## Was sich geändert hat

| Änderung | Datei |
|---|---|
| `marketplace` und `affiliate` ersetzt durch `providers.amazon` und `providers.ebay` | `site.config.json` |
| `buildEbayLink` mit EPN-Parametern, wirft ohne `campid` oder `mkrid` | `lib/rules.js` |
| `affiliateLink({ provider, itemId, placement, customId })` als gemeinsame Fassade | `lib/site.js` |
| `provider`-Feld in Quell- und Ausgabedaten, Kennung je Anbieter validiert | `data/`, `scripts/build-deals.cjs` |
| `npm run add` erkennt amazon.de und ebay.de automatisch und lehnt .com ab | `scripts/add-deal.cjs` |
| Karte zeigt Anbieter-Badge, Beschriftung folgt dem Anbieter | `components/DealCard.jsx` |
| `<AffiliateLink provider="ebay" itemId="…">` für Textlinks | `components/AffiliateLink.jsx` |
| eBay in Impressum, Datenschutz, Footer und Transparenzseite ergänzt | `app/` |

Rotation ID für ebay.de: `707-53477-19255-0`, aus der EPN-Doku abgetragen statt geraten. Sie ist
marktplatzspezifisch; mit der US-Rotation-ID würde ein Link auf ebay.de nicht korrekt zugeordnet.

## Ein Fehler in meiner eigenen Prüfung

Die neue Regel „jeder genutzte Anbieter muss in Impressum und Datenschutz stehen" habe ich
gegengetestet, indem ich eBay aus dem Impressum entfernt habe – und die Prüfung lief durch. Grund:
sie suchte nach „eBay", und das steckt bereits in „ebay.de" im Abschnitt zu externen Links. Die
Prüfung sucht jetzt nach dem Programmnamen (`disclosureKeyword`, also „eBay Partner Network" bzw.
„Amazon-Partnerprogramm"). Danach schlug der Gegentest korrekt an.

Merke für später: eine Prüfung, die beim absichtlichen Bruch nicht anschlägt, ist schlimmer als
keine – sie erzeugt Sicherheit, die nicht da ist.

## Neue Prüfungen

- eBay-Links: `campid`, `mkrid`, `mkevt`, `mkcid` vorhanden; `mkrid` stimmt mit der Konfiguration
  überein; Campaign ID ist 10-stellig numerisch und in der Konfiguration hinterlegt
- Produktkennung passt zum Anbieter (10-stellige ASIN gegen 9- bis 15-stellige Artikelnummer)
- Doppelte Produkte werden je Anbieter erkannt, nicht global
- Jeder tatsächlich verlinkte Anbieter muss in beiden Rechtsseiten offengelegt sein

## Zahlen

24 Tests grün (7 neue für den eBay-Linkbau). `npm run check` bestanden. Konsistenz-Check sauber
über 22 Dateien. Mit einem eBay-Testartikel probeweise gebaut: 5 Produkte, beide Anbieter, Prüfung
bestanden – Testartikel danach wieder entfernt.

---

# Nachtrag 6: eBay-Aktionsfläche

Auf Wunsch eine Fläche für eBay-Schnäppchen gebaut – bewusst nicht für einzelne Artikelangebote,
sondern für die Kategorie-/Eventseiten aus dem EPN-Dashboard ("VERKAUF + VERANSTALTUNGEN").

## Warum keine Einzelangebote

Eine Amazon-ASIN ist eine Produktkennung und bleibt gültig. Eine eBay-Artikelnummer ist eine
Angebotskennung: ist das Angebot verkauft oder ausgelaufen, ist der Link tot – oft innerhalb
weniger Tage. Eine handgepflegte Liste einzelner Artikelnummern wäre nach kurzer Zeit eine
Sammlung von 404ern. Kategorie- und Eventseiten laufen dagegen über Monate und tragen ihr eigenes,
vom Dashboard angegebenes Ablaufdatum – dafür lässt sich eine belastbare Ablauflogik bauen.

## Was gebaut wurde

| Teil | Datei |
|---|---|
| Ablaufprüfung (`isEventActive`, `daysUntilExpiry`) als reine Funktionen | `lib/rules.js` |
| Lädt und filtert aktive Events, sortiert nach Restlaufzeit | `lib/ebay-events.js` |
| Anzeige auf der Startseite, rendert nichts bei leerer Liste | `components/EbayEvents.jsx` |
| Pflegedatei mit Anleitung im Hinweisfeld | `data/ebay-events.json` |
| Prüfung: Marktplatz, campid, mkrid, Ablaufdatum-Format, doppelte IDs; Warnung bei <7 Tagen Restlaufzeit | `scripts/validate.cjs` |
| 8 Tests für die Ablauflogik | `tests/price-rules.test.js` |

## Gegengetestet, jede Prüfung einzeln absichtlich gebrochen

Link auf ebay.com statt ebay.de, falsche Rotation ID, fehlende campid, abgelaufenes Datum (führt
zu Warnung, nicht Abbruch – die Aktion verschwindet automatisch), bald ablaufendes Datum
(Warnung), doppelte id, unlesbares Datumsformat. Alle sieben haben angeschlagen. Zusätzlich mit
zwei Events geprüft, dass die Sortierung nach Restlaufzeit stimmt (7 Tage vor 174 Tagen).

## Was bewusst nicht automatisiert ist

Das Kopieren der Links selbst. Ein automatisiertes Abgreifen einzelner eBay-Angebote per Scraping
oder ohne Freigabe würde die laufende Buy-API-Bewerbung unterlaufen und das EPN-Konto riskieren –
genau das Konto, an dem die Einnahmen hängen. Die Fläche ist damit so weit automatisiert, wie es
ohne API sauber geht: ein Link mit Datum eintragen, der Rest läuft von selbst, und die Seite kann
nicht in einen Zustand mit toten Werbelinks laufen.

## Zahlen

32 Tests grün (8 neue für die Ablauflogik). `npm run check` bestanden mit 0 eBay-Aktionen (leere
Startdatei) und probeweise mit 2 (Testdaten danach wieder entfernt). Konsistenz-Check sauber über
24 Dateien.

---

# Nachtrag 7: Repositionierung zur breiten Schnäppchenseite

Korrektur zu Nachtrag 6: die Annahme, die Seite müsse thematisch bei Küche/Reinigung bleiben, war
falsch. Ziel ist eine breite Schnäppchenseite nach Vorbild mydealz. Entsprechend angepasst:

## Was sich geändert hat

| Änderung | Datei |
|---|---|
| Titel/Meta von „handverlesene Amazon-Funde" auf „Schnäppchen und Rabattaktionen" | `app/layout.js` |
| Hero-Text, neue Zwischenüberschrift „Ausgewählte Produkte" zur Abgrenzung von den Aktionskacheln | `app/page.js` |
| Aktionsfläche heißt jetzt „Aktuelle Rabattaktionen" statt „eBay-Aktionen" | `components/EbayEvents.jsx` |
| Eigener Abschnitt zu Rabattaktionen mit angepassten Kriterien (kein Themenfilter, dafür Echtheit und Aktualität) | `app/transparenz/page.js` |
| Redaktionsplan erweitert: Beiträge 7 (Rabatt-Erkennung) und 8 (Sneaker-Guide) verbinden Ratgeber und Fashion-Aktionen inhaltlich | `CONTENT-PLAN.md` |

## Acht Rabattaktionen eingepflegt

Asics, Crocs, Tom Ford, Sioux, Wrangler, zero, adidas, Bullboxer – alle mit campid 5339192475,
Rotation ID 707-53477-19255-0, Ablaufdaten laut Dashboard bis 2030. Alle acht Links gegen
`npm run check` geprüft, keine Beanstandung.

## Wichtige Klarstellung in der Transparenzseite

Bei Rabattaktionen wird nicht jedes einzelne Angebot der Aktion geprüft – bei Outlet-Seiten mit
teils hunderten Artikeln ist das praktisch nicht möglich. Die Seite verlinkt die Aktion, die
Einzelprüfung passiert im Shop. Das unterscheidet sich bewusst von den kuratierten Produkten, bei
denen jede Artikelnummer einzeln verifiziert wird.

## Ein eigener Fehler, hier korrigiert

Ich hatte in der vorigen Runde angenommen, Fashion-Outlets passten nicht zur Seite, und wollte sie
zurückhalten, bis der Nutzer das bestätigt. Richtig war, zu fragen statt zu unterstellen – aber die
Vermutung selbst beruhte auf einer Fehlannahme über das Produktziel, die im Gespräch aufgeklärt
wurde. Für künftige Erweiterungen gilt jetzt: Rabattaktionen sind themenoffen, Ratgeber bleiben
fokussiert.

## Zahlen

32 Tests grün. `npm run check` bestanden: 4 Produkte, 3 Ratgeber, 8 Rabattaktionen. Konsistenz-Check
sauber über 24 Dateien (eine fehlende CSS-Klasse `section-heading` beim ersten Durchlauf gefunden
und behoben).

---

# Nachtrag 8: drei neue Beiträge, Tiefenprüfung, ein echter Fund

## Neue Beiträge

| Beitrag | Verbindung |
|---|---|
| Heißluftfritteuse richtig reinigen | verlinkt Cosori Dual Blaze TwinFry, Ninja Foodi DualZone |
| Wie erkennt man einen echten Rabatt im Outlet | kein Produktlink, verweist auf die Rabattaktionen-Fläche auf der Startseite |
| Laufschuhe kaufen | verlinkt direkt die Asics- und adidas-Outlet-Aktionen aus `ebay-events.json` |

Damit stehen 6 von 10 Beiträgen für die Amazon-Kontoprüfung.

## STATUS.md aufgeräumt

War an mehreren Stellen veraltet: Produktzahl, „Amazon-Tracking-IDs noch anzulegen" obwohl das
für eBay längst erledigt war, keine Erwähnung der TSI-Sperre. Neu geschrieben mit ehrlichem
aktuellem Stand statt fortgeschriebener alter Aussagen.

## Ein Gestaltungsfund: Startseiten-Teaser hätte neue Beiträge nie gezeigt

Die Teaser-Box auf der Startseite filterte Ratgeber nach Übereinstimmung mit vorhandenen
Produktkategorien (Küche, Reinigung). Sinnvoll, solange die Seite eng auf Küchengeräte fokussiert
war – mit der Öffnung zur breiten Schnäppchenseite hätte das aber „Echter Rabatt im Outlet" und
„Laufschuhe kaufen" dauerhaft aus der Box ausgesperrt, unabhängig davon, wie viele themenoffene
Beiträge noch dazukommen. Die Ratgeber-Übersicht selbst war davon nicht betroffen (zeigt alle
sechs), nur die Startseiten-Teaser-Box.

Behoben: passende Beiträge kommen weiterhin zuerst, aber die Box füllt sich mit den übrigen auf,
statt sie kategorisch auszuschließen. Mit einem einfachen Beispieldatensatz gegengeprüft, dass
die Sortierung (erst Kategorie-Treffer nach Aktualität, dann der Rest nach Aktualität) tut, was
sie soll.

## Ein Fund mit echtem Fehlerpotenzial: next.config.mjs kannte nur Amazon-Bilddomains

`remotePatterns` erlaubte ausschließlich `m.media-amazon.com` und
`images-eu.ssl-images-amazon.com`. Der Fehler wäre unsichtbar geblieben, bis jemand ein
eBay-Bild einträgt (eBay liefert Bilder typischerweise über `i.ebayimg.com`) – dann hätte
`next/image` das Bild stillschweigend abgelehnt, kein Build-Fehler, nur ein kaputtes Bild zur
Laufzeit. `i.ebayimg.com` ergänzt.

Damit das nicht erneut unbemerkt bleibt: `npm run check` prüft jetzt jede Bild-URL in
`deals.json` gegen die in `next.config.mjs` erlaubten Hosts und bricht ab, wenn ein Host fehlt.
Gegengetestet mit einer bewusst falschen Domain (schlägt an) und einer erlaubten (geht durch) –
beim ersten Gegentest versehentlich denselben Host geprüft, den ich gerade erst erlaubt hatte,
was natürlich nichts beweist; mit einer echten fremden Domain wiederholt und korrekt bestätigt.

## Sonst geprüft, ohne Befund

- Alle Produktkennungen in Ratgeber-Inline-Links stimmen mit `deals.json` überein
- Keine doppelten Slugs in `lib/content.js`
- „Aktualisiert am"-Datum in jedem Ratgeber-Text stimmt mit dem Datum in `lib/content.js` überein
  (sechsmal geprüft, keine Abweichung)
- Copyright-Jahr im Footer ist dynamisch, nicht hartkodiert

## Neu: DEPLOY.md

Schritt-für-Schritt-Anleitung für ein Gerät ohne die TSI-Chrome-Sperre: GitHub-Repo anlegen,
Personal-Access-Token, Push-Befehle, Vercel-Import, Umgebungsvariable, Domain, Search Console.
Ziel: der eigentliche Deploy morgen ist reines Abarbeiten, kein Nachdenken mehr nötig.

## Zahlen

32 Tests grün. `npm run check` bestanden: 4 Produkte, 6 Ratgeber, 8 eBay-Aktionen. Konsistenz-Check
sauber über 27 Dateien.

---

# Nachtrag 9: 60 neue Produkte, Verifikation und Kategorienbereinigung

## Verifikation vor Übernahme

Anders als die vorherige 400-Zeilen-Datei: hier stammen die Kennungen laut Angabe aus einer
ChatGPT-Recherche mit aktiviertem Websuche/Browsing, jede Zeile hat eine individuelle
Beschreibung statt Textbausteinen. Strukturell geprüft (keine Duplikate, korrektes
ASIN-/Artikelnummer-Format, alle URLs auf amazon.de/ebay.de, Kennung im URL-Pfad enthalten) –
alles unauffällig.

Zusätzlich 3 Stichproben per Websuche gegengeprüft:

| Kennung | Ergebnis |
|---|---|
| B0DPN844MR (Samsung Galaxy S25 Ultra) | existiert auf amazon.de, Titel stimmt exakt |
| B0CYLWTZD1 (Samsung Galaxy A55, Navy, 128 GB) | existiert auf amazon.de, Titel stimmt exakt |
| 314774742989 (Soundcore Q20i, eBay) | existiert auf ebay.de, sogar der Zustand "generalüberholt" stimmt mit der Notiz in der Tabelle überein |

3 von 3 bestätigt. Deutlich verlässlicherer Datensatz als der vorherige Versuch – vermutlich
weil hier tatsächlich mit Websuche gearbeitet wurde statt aus dem Gedächtnis generiert.

**Restrisiko, das bestehen bleibt:** eBay-Einzelangebote (48 von 60 Produkten) können jederzeit
verkauft oder beendet werden, unabhängig von der Datenqualität – das ist keine Eigenschaft
dieser Liste, sondern der Bauart von Einzelangeboten. Regelmäßige Kontrolle auf tote Links ist
sinnvoll, sobald mehr Zeit vergangen ist.

## Kategorien bereinigt

Die Rohdaten brachten 30 unterschiedliche, teils sehr feine Kategorien mit (z. B. "Smart Home /
Überwachungskameras", "Audio / Open-Ear-Kopfhörer"). Der Kategorie-Filter auf der Startseite
hätte daraus 30 Buttons gemacht. Vereinfacht auf den Teil vor dem "/" als Oberkategorie – daraus
wurden 17 Kategorien mit klaren Schwerpunkten: Audio (19), Smart Home (13), Powerbanks (8),
Haushalt (4), Küche (3), Smartphones (3), Rest als Einzelkategorien mit 1–3 Produkten.

## Ergebnis

64 Produkte insgesamt (16 Amazon, 48 eBay), alle mit Status `ready`, alle ohne Bild (nächster
Schritt: Bild-URLs ergänzen). `npm run check` bestanden, 32 Tests weiterhin grün.

---

# Nachtrag 10: 176 weitere Produkte, Gesamtbestand 240

## Wichtiger Fund vor der Übernahme

Die hochgeladene 236-Zeilen-Datei war keine unabhängige neue Liste, sondern die vorherige
60er-Liste plus 176 zusätzliche Produkte – alle 60 bereits importierten Einträge steckten
unverändert wieder drin (gleiche Kennung, gleicher Titel, gleiche Beschreibung). Vor der
Übernahme geprüft und alle 60 korrekt als Duplikate übersprungen, nur die 176 tatsächlich neuen
Zeilen eingefügt.

## Verifikation

2 Stichproben aus den 176 neuen per Websuche geprüft:

| Kennung | Ergebnis |
|---|---|
| B00400OMU0 (De'Longhi Magnifica S ECAM 22.110.B) | existiert auf amazon.de, Titel stimmt exakt |
| 168199918443 (Fractal Design Define XL, eBay) | existiert live auf ebay.de, Zustand "Gut – Refurbished" passt |

2 von 2 bestätigt, zusammen mit den 3 von 3 aus der vorherigen Runde also 5 von 5 Stichproben
über beide Dateien hinweg korrekt. Deutlich verlässlichere Datenquelle als der erste,
verworfene 400-Zeilen-Versuch.

## Ergebnis

240 Produkte insgesamt (36 Amazon, 204 eBay), 53 Kategorien nach Vereinfachung (Text vor dem
"/"). Bei dieser Menge sind auch kleinere Kategorien mit wenigen Produkten sinnvoll nutzbar –
anders als am Anfang mit 4 Produkten bleibt der Filter trotz vieler Kategorien brauchbar, weil
die Top-15-Kategorien den Großteil der Produkte abdecken (Audio 19, Computer 16, Smart Home 13,
Haushalt 13, Garten 12, Elektronik 12, Küche 11).

`npm run check` bestanden, 32 Tests weiterhin grün. Alle 240 Produkte ohne Bild – bei dieser
Menge ist das manuelle Nachtragen von Bildern nicht mehr realistisch handhabbar, das wird zum
nächsten größeren Thema.
