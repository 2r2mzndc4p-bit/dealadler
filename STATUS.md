# Stand 19.08.2026

## Prüfungen

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| Daten, Struktur, Recht, Compliance | `npm run check` | bestanden – 4 Produkte (Amazon + eBay-Provider gemischt), 3 Ratgeber, 8 eBay-Aktionen |
| Regel-Logik (Preise, Links, Ablauf) | `npm test` | 32 von 32 |
| Konsistenz (Imports, CSS, Routen, Client-Grenzen) | Skript im Container | sauber, 24 Dateien |
| `next build` | – | noch nie gelaufen. Sandbox hat kein `npm install`, TSI-Rechner blockt github.com/vercel.com per Chrome-Policy. Verschoben auf ein Gerät ohne diese Sperre. |

## Der Weg zu Einnahmen – zwei Amazon-Hürden

1. **3 qualifizierte Verkäufe in 180 Tagen**, sonst wird das Amazon-Konto geschlossen. Dazu eine
   manuelle Prüfung, die „starke Originalinhalte" verlangt – Faustregel **zehn Beiträge**.
2. **10 qualifizierte Verkäufe in 30 Tagen** für den Creators-API-Zugang, erst damit sind
   Amazon-Preise erlaubt.

eBay ist unabhängig davon: Verkäufe über die Rabattaktionen zählen nicht auf die
Amazon-Verkäufe ein, laufen aber schon jetzt ohne API-Zugang (Schritt 2 der eBay-Anleitung ist
erledigt).

## Was schon steht

- **4 Amazon-Produkte**, einzeln verifizierte ASINs, Status `ready`: Cosori TurboBlaze, Cosori Dual
  Blaze TwinFry, Ninja Foodi DualZone, Roborock Q7 M5
- **8 eBay-Rabattaktionen**, Ablaufdaten bis 2030, alle mit korrektem Tracking geprüft
- **3 Ratgeber** (~800–1100 Wörter, eigener Text): Heißluftfritteuse kaufen, Fritteuse vs. Backofen,
  Saugroboter kaufen
- Rechtsseiten (Impressum, Datenschutz, Transparenz) nennen beide Partnerprogramme korrekt
- Anbieterunabhängiger Code: Amazon und eBay teilen sich Validierung, Link-Bau, Tests
- Getrennte Tracking-IDs je Platzierung (Produktkarten/Ratgeber) für beide Anbieter angelegt

## Was fehlt – sortiert nach Wirkung

### Bringt am meisten, kostet am wenigsten
| Was | Aufwand | Warum zuerst |
|---|---|---|
| 4 Produktbilder per SiteStripe/eBay-Bildlink eintragen | 15 Minuten | Karten mit Platzhalter statt Foto konvertieren nachweislich schlechter – reiner Umsatzhebel ohne Risiko |
| Restliche 7 Ratgeber schreiben (Plan liegt in `CONTENT-PLAN.md`) | der eigentliche Brocken | Ohne zehn Beiträge keine Amazon-Freigabe, unabhängig von Verkäufen |

### Sobald ein Gerät ohne TSI-Sperre verfügbar ist
| Was | Aufwand |
|---|---|
| GitHub-Repo anlegen, Code pushen (ZIP liegt bereit) | 10 Minuten |
| Bei Vercel importieren, Domain verbinden | 15 Minuten |
| Umgebungsvariable `NEXT_PUBLIC_SHOW_PRICES=false` in Vercel setzen | 2 Minuten |
| Search Console einrichten, Sitemap einreichen | 20 Minuten |

### Später
- Amazon-Bewerbung erst einreichen, wenn ~10 Beiträge stehen
- Nach ersten Amazon-Verkäufen: PartnerNet-/EPN-Berichte nach Tracking-ID auswerten, bessere
  Platzierung ausbauen
- Ab 10 Amazon-Verkäufen/30 Tage: Creators-API beantragen, `NEXT_PUBLIC_SHOW_PRICES=true`
- eBay Buy-API-Bewerbung (Schritt 3+4 aus `EBAY-SETUP.md`) – lohnt sich erst mit mehr Beiträgen

## Bekannte Baustellen, unabhängig vom Text

- Domain-Festlegung `dealadler.de` vs. `www.dealadler.de` noch offen (`site.config.json` nutzt
  aktuell ohne-www)
- W-8-Steuerdokument bei eBay noch nicht eingereicht – ohne das keine Auszahlung
- Gewerbe-/Steueranmeldung für Affiliate-Einnahmen – gehört zum Steuerberater, nicht zum Code
