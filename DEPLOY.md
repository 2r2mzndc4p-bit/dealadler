# Deploy – Schritt für Schritt

Für ein Gerät, auf dem github.com und vercel.com nicht durch eine Chrome-Enterprise-Richtlinie
gesperrt sind (privater Laptop, Handy mit Git-App). Kein Nachdenken nötig, nur abarbeiten.

## Vorbereitung

- `dealadler-git-ready.zip` herunterladen und entpacken. Enthält bereits ein initialisiertes
  Git-Repository mit einem Commit (`git log` zeigt „Initial commit: DealAdler v0.4").
- Ein GitHub-Konto mit aktiviertem **Personal Access Token** (siehe Schritt 2) statt Passwort –
  `git push` über HTTPS akzeptiert seit einiger Zeit kein Passwort mehr.

## Schritt 1 – Leeres Repository auf GitHub anlegen

`github.com/new`

- Name: `dealadler` (oder frei wählbar)
- **Ohne** README, ohne `.gitignore`, ohne Lizenz anhaken – sonst entsteht sofort ein Konflikt mit
  dem bereits vorhandenen `README.md` im Repo
- Sichtbarkeit: **Private** empfohlen, solange die Seite im Aufbau ist. `site.config.json` enthält
  keine Geheimnisse, aber unfertigen Code muss niemand sehen.

## Schritt 2 – Personal Access Token erstellen

`github.com/settings/tokens` → **Generate new token (classic)**

- Scope: `repo` reicht
- Ablaufdatum: 90 Tage oder länger, je nach Präferenz
- Token einmalig sichtbar – direkt in einen Passwortmanager kopieren

## Schritt 3 – Pushen

Im entpackten Ordner:

```bash
cd dealadler
git remote add origin https://github.com/<dein-nutzername>/dealadler.git
git push -u origin main
```

Beim Push nach Zugangsdaten gefragt: Nutzername wie gewohnt, als Passwort den Token aus Schritt 2
einfügen.

## Schritt 4 – Bei Vercel importieren

`vercel.com/new`

- Mit GitHub anmelden/verbinden, falls noch nicht geschehen
- Repository `dealadler` auswählen, **Import**
- Framework wird automatisch als Next.js erkannt, Build-Einstellungen unverändert lassen

## Schritt 5 – Umgebungsvariable setzen

Im Vercel-Projekt unter **Settings → Environment Variables**:

| Name | Wert |
|---|---|
| `NEXT_PUBLIC_SHOW_PRICES` | `false` |

Ohne diese Variable nimmt der Code denselben Wert an (Standard ist `false`), sie schadet aber
nicht, gesetzt zu sein – falls sie später auf `true` gestellt wird, sobald die Amazon-Preisfreigabe
steht, ist der Ort dafür bekannt.

**Nicht setzen:** Amazon- oder eBay-Zugangsdaten. Die stehen aktuell nirgends im Projekt, weil sie
noch nicht gebraucht werden (siehe `COMPLIANCE.md`).

## Schritt 6 – Domain verbinden

Unter **Settings → Domains**: `dealadler.de` eintragen, DNS-Einträge beim Domain-Anbieter setzen
(Vercel zeigt die nötigen Werte an). Whether `dealadler.de` oder `www.dealadler.de` die
Hauptvariante wird: `site.config.json` → `siteUrl` verwendet aktuell die Variante ohne `www`. Die
andere Variante in Vercel als Redirect auf die Hauptdomain einrichten, sonst indexiert Google
beide separat.

## Schritt 7 – Build prüfen

Der erste Build läuft automatisch nach dem Import. Prüfen:

- Build-Log zeigt `npm run check` erfolgreich vor dem eigentlichen `next build`
  (`prebuild`-Skript in `package.json`)
- Alle Seiten erreichbar: `/`, `/ratgeber`, die sechs Ratgeber-Unterseiten, `/transparenz`,
  `/impressum`, `/datenschutz`
- Rabattaktionen auf der Startseite sichtbar (8 Stück, Fashion-Outlets)

Schlägt der Build fehl, bricht `npm run check` ihn ab – die Fehlermeldung im Vercel-Log benennt
genau, was fehlt (siehe `scripts/validate.cjs` für die Bedeutung der Meldungen).

## Schritt 8 – Suchmaschinen

`search.google.com/search-console`

- Property für `dealadler.de` anlegen, Eigentümerschaft per DNS-TXT-Record oder HTML-Datei
  bestätigen
- Sitemap einreichen: `https://dealadler.de/sitemap.xml`

## Danach

Änderungen am Code laufen ab jetzt wieder normal über diese Unterhaltung – ich bereite die
Dateien vor, du musst nur noch gelegentlich pushen (oder wir finden bis dahin einen Weg, der ohne
manuellen Zwischenschritt auskommt, falls die TSI-Sperre ein Dauerzustand bleibt).
