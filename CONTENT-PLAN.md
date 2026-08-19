# Redaktionsplan

Amazon verlangt bei der Kontoprüfung „starke Originalinhalte", Faustregel zehn Beiträge. Drei
stehen. Sieben fehlen.

## Positionierung

DealAdler ist eine breite Schnäppchenseite nach dem Vorbild mydealz – keine reine
Küchengeräte-Seite. Zwei Inhaltsarten ergänzen sich:

- **Rabattaktionen** (eBay-Kategorie-/Outlet-Seiten): laufend aktuell, ohne redaktionellen
  Aufwand, decken beliebige Themen ab (Mode, Schuhe, Elektronik, was das EPN-Dashboard hergibt).
- **Ratgeber mit ausgewählten Produkten**: der Teil, der bei der Amazon-Prüfung zählt und
  Vertrauen aufbaut. Hier bleibt Themenfokus wichtig – ein Ratgeber ohne roten Faden bringt
  niemandem etwas.

Die Ratgeber müssen sich also nicht auf Küche/Reinigung beschränken, sollten aber weiterhin in
sich thematisch klar sein: lieber „Saugroboter kaufen" als ein Sammelsurium-Artikel über
irgendwelche Produkte.

## Veröffentlicht

| # | Beitrag | Suchintention | Kategorie |
|---|---|---|---|
| 1 | Heißluftfritteuse kaufen: worauf es wirklich ankommt | Kaufberatung, unentschlossen | Küche |
| 2 | Heißluftfritteuse oder Backofen | „lohnt sich das überhaupt" | Küche |
| 3 | Saugroboter kaufen: was die Pascal-Zahl verschweigt | Kaufberatung, unentschlossen | Reinigung |

## Geplant

| # | Beitrag | Suchintention | Warum dieser Beitrag |
|---|---|---|---|
| 4 | Heißluftfritteuse richtig reinigen | Problem nach dem Kauf | Zubehör- und Ersatzteilbedarf, wenig Beratungsaufwand. |
| 5 | Welche Größe braucht eine Heißluftfritteuse für 2, 4 oder 6 Personen | konkrete Frage | Enge Suchanfrage mit klarer Antwort. |
| 6 | Saugroboter mit Absaugstation: lohnt der Aufpreis | Vergleich vor dem Kauf | Führt in höhere Preisklasse, höhere Provision pro Verkauf. |
| 7 | Wie erkennt man einen echten Rabatt im Outlet | Aufklärung, passt zu den Aktionskacheln | UVP-Vergleiche sind oft geschönt – ein Beitrag, der genau erklärt, worauf man bei „Bis zu X % sparen" achten sollte, verbindet Ratgeber und Aktionsfläche inhaltlich. |
| 8 | Sneaker-Guide: worauf es bei Laufschuhen ankommt | Kaufberatung, passt zu Asics/adidas-Aktionen | Erste Themenerweiterung außerhalb Küche/Reinigung, direkt an die Fashion-Aktionen anschließbar. |
| 9 | Ersatzteile und Verbrauchskosten bei Saugrobotern | Folgekosten | Wiederkehrender Bedarf statt Einmalkauf. |
| 10 | Was in eine Heißluftfritteuse nicht hineingehört | Problem, Neugier | Leicht zu schreiben, verlinkt auf Beitrag 1. |

Beitrag 7 und 8 sind neu gegenüber der Küchen-fokussierten Fassung und knüpfen bewusst an die
Fashion-Rabattaktionen an, die jetzt auf der Startseite laufen.

## Regeln für jeden Beitrag

- Keine Preisangaben, auch nicht ungefähr. `npm run check` prüft das.
- Mindestens einen Querverweis auf einen anderen Beitrag setzen und einen zurück.
- Jedes verlinkte Produkt muss in `data/deals.json` stehen, sonst bricht die Prüfung ab.
- Werbelinks über `<AffiliateLink provider="…" asin="…" / itemId="…">`, nie als reines `<a href>`.
- Nach zwei bis drei Beiträgen `lib/content.js` ergänzen, sonst fehlen sie in Navigation und
  Sitemap.

## Rabattaktionen pflegen

Getrennt vom Redaktionsplan, laufend statt einmalig: neue Aktionen aus dem EPN-Dashboard in
`data/ebay-events.json` eintragen, siehe `EBAY-SETUP.md`. Kein Themenfilter nötig – was das
Dashboard anbietet, kann rein, solange Ablaufdatum und Tracking-Parameter stimmen.

## Was danach kommt

Erst wenn zehn Beiträge stehen, lohnen Kategorieseiten (`/kueche`, `/mode`, `/reinigung`) als
eigene Landingpages, die Ratgeber und passende Rabattaktionen zusammenführen.
