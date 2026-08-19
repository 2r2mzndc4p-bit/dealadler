# eBay einrichten – Schritt für Schritt

Stand 18.08.2026. Reihenfolge nicht vertauschen: Schritt 2 setzt Schritt 1 voraus, Schritt 4 setzt
Schritt 2 und 3 voraus.

## Was du am Ende brauchst

| Wert | Wofür | Woher |
|---|---|---|
| Campaign ID (10-stellig) | Pflicht in **jedem** Affiliate-Link. Ohne sie keine Provision. | EPN |
| App ID (Client ID) | API-Zugang | Developer-Konto ✅ hast du |
| Dev ID | API-Zugang | Developer-Konto ✅ hast du |
| Cert ID (Client Secret) | API-Zugang, wie ein Passwort behandeln | Developer-Konto ✅ hast du |
| Rotation ID (mkrid) | Marktplatz-Kennung für ebay.de im Link | Doku-Tabelle, siehe Schritt 5 |

Der Developer-Account allein verdient nichts. Er ist der technische Zugang, EPN ist die Geldseite.

---

## Erledigt ✅

- EPN-Konto steht
- Developer-Keyset steht (App ID, Dev ID, Cert ID)
- Campaign IDs angelegt und in `site.config.json` eingetragen:

| Kampagne | ID | Verwendung |
|---|---|---|
| Produktkarten | 5339192474 | Karten auf der Startseite |
| Ratgeber | 5339192475 | Textlinks in Beiträgen |
| default | 5339189467 | Auffangbecken |

- Rotation ID für ebay.de: `707-53477-19255-0` (aus der EPN-Doku, marktplatzspezifisch)
- Code ist anbieterunabhängig, eBay-Produkte können ab sofort aufgenommen werden

**Offen:** W-8-Steuerdokument einreichen (ohne das keine Auszahlung), Buy-API-Bewerbung.

## eBay-Aktionen einpflegen

Auf der Startseite gibt es jetzt eine Aktionsfläche für eBay-Kategorie- und Eventseiten – die
Fläche, die im EPN-Dashboard unter „VERKAUF + VERANSTALTUNGEN" mit „Copy Link"-Knöpfen zu sehen
ist. Bewusst **keine** einzelnen Artikelangebote: eine eBay-Artikelnummer ist eine Angebotskennung
und kann innerhalb weniger Tage ungültig werden, sobald das Angebot verkauft oder ausgelaufen ist.
Kategorie- und Eventseiten laufen dagegen über Monate und tragen ihr eigenes Ablaufdatum.

**So gehst du vor:**

1. Im EPN-Dashboard unter „VERKAUF + VERANSTALTUNGEN": Location auf **eBay DE** stellen (nicht
   eBay US), Kampagne auf **Produktkarten**.
2. Bei der gewünschten Aktion auf **Copy Link** klicken.
3. In `data/ebay-events.json` einen Eintrag ergänzen:

   ```json
   {
     "id": "kurzer-eindeutiger-schluessel",
     "title": "Bis zu 70 % auf Diamantschmuck",
     "description": "Ein Satz Einordnung.",
     "expiresAt": "2027-02-08",
     "affiliateLink": "<eingefügter Link>",
     "addedAt": "2026-08-18"
   }
   ```

   Das Ablaufdatum steht direkt auf der Aktionskarte im Dashboard (Feld „Expires").
4. `npm run check` ausführen.

**Was automatisch passiert:**

- Abgelaufene Aktionen werden auf der Startseite nicht mehr angezeigt – dafür sorgt
  `lib/rules.js` (`isEventActive`), nicht manuelles Löschen.
- `npm run check` bricht ab, wenn: der Link nicht auf `ebay.de` zeigt, `campid` oder `mkrid`
  fehlen, die Rotation ID nicht zur Konfiguration passt, das Ablaufdatum fehlt oder ungültig ist,
  oder die `id` doppelt vergeben ist.
- Läuft eine Aktion in weniger als 7 Tagen ab, gibt `npm run check` eine Warnung aus – rechtzeitig
  Ersatz suchen, bevor die Fläche leer wird.
- Mehrere Aktionen werden nach Ablaufdatum sortiert, die am schnellsten auslaufende zuerst.

**Was nicht automatisiert ist, absichtlich:** Das Kopieren der Links selbst. Automatisiertes
Abgreifen einzelner eBay-Angebote (Scraping oder unautorisierte API-Nutzung) würde die laufende
Buy-API-Bewerbung unterlaufen und das EPN-Konto riskieren – genau das Konto, an dem die Einnahmen
hängen. Sobald der API-Zugang steht, kann diese Fläche durch echte Live-Angebote ersetzt werden.

---

## Schritt 1 – eBay Partner Network beitreten ✅

**Link:** https://partnernetwork.ebay.de
(falls das umleitet: https://partnernetwork.ebay.com und oben Deutschland wählen)

- Mit deinem normalen eBay-Konto anmelden, dann Publisher-Bewerbung ausfüllen
- Website angeben: `dealadler.de`
- Steuerliche Angaben und Auszahlungsdaten hinterlegen

Rechne mit einer manuellen Prüfung. Wie bei Amazon schaut sich eBay die Seite an – mit vier
Produkten und drei Beiträgen ist das knapp. Wenn du wartest, bis die Beiträge 4 bis 7 aus
`CONTENT-PLAN.md` stehen, steigen die Chancen deutlich.

**Richtlinien vorher lesen:** https://partnernetwork.ebay.com/page/network-agreement

---

## Schritt 2 – Campaign ID holen ✅

Nach der Freischaltung im EPN-Konto: **Campaigns** im oberen Menü. Es existiert bereits eine
Standard-Kampagne; du kannst eigene anlegen.

Leg mehrere an, analog zu den Amazon-Tracking-IDs – etwa eine für Produktkarten und eine für
Ratgeber-Textlinks. Zusätzlich gibt es die **Custom ID** (bis 256 Zeichen), mit der du innerhalb
einer Kampagne oder über mehrere hinweg feiner unterscheiden kannst.

Ab hier kannst du **ohne API** schon Geld verdienen: Links per Hand bauen (Schritt 5) reicht.

---

## Schritt 3 – Buy-API-Bewerbung einreichen

Die Browse API ist eine eingeschränkte Buy-API. Der Ablauf:

1. EPN-Mitgliedschaft (Schritt 1) ✔
2. EPN-Richtlinien lesen und verstehen
3. **Buy API Application** vollständig ausfüllen und abschicken
4. Auf die Bestätigungsmail antworten und **Mockups und Datenflüsse** deines Nutzererlebnisses
   mitschicken

**Anforderungen und Antragsweg:** https://developer.ebay.com/api-docs/buy/static/buy-requirements.html
**Überblick Buying-Apps:** https://developer.ebay.com/develop/get-started/get-started-on-a-buying-application

Für die Mockups kannst du Screenshots der bestehenden Seite nehmen – Produktkarte, Ratgeber mit
Textlink, Startseite. Genau dafür ist es gut, dass die Seite schon steht.

---

## Schritt 4 – Application Growth Check

Der verpflichtende letzte Schritt, den das eBay-Team vor der Freigabe deines Production-Keysets
durchführt. Ticket mit dem Betreff `Buy API Production Access (eBay user ID)` eröffnen.

**Antrag:** https://developer.ebay.com/api-docs/static/gs_request-an-application-growth.html
**Erklärung:** https://developer.ebay.com/api-docs/static/gs_use-the-application-growth.html

Der Check ist kostenlos. Die Prüfkriterien enthalten technische Punkte, die du beachten musst:
keine eBay-Seiten in einem iFrame einbinden, und die Anwendung muss damit umgehen können, dass
sich die Anzahl der Ergebnisse pro Seite ändert.

**Der wichtige Unterschied zu Amazon:** eBays Tor ist eine redaktionelle und technische Prüfung,
keine Verkaufsschwelle. Es gibt kein „10 Verkäufe in 30 Tagen". Überzeugt das Konzept, bekommst du
API-Zugang ohne einen einzigen Verkauf – und damit Live-Preise.

---

## Schritt 5 – Links richtig bauen

**Doku:** https://developer.ebay.com/api-docs/buy/static/ref-epn-link.html

Das macht jetzt der Code. Du brauchst nur die Artikelnummer:

```bash
npm run add -- "https://www.ebay.de/itm/123456789012"
```

Gebaut wird daraus:

```
https://www.ebay.de/itm/{artikelnummer}?mkevt=1&mkcid=1&mkrid=707-53477-19255-0&campid={kampagne}&toolid=10001
```

`npm run check` bricht ab, wenn `campid`, `mkrid`, `mkevt` oder `mkcid` fehlen oder die Rotation ID
von der Konfiguration abweicht. Ein Link ohne Tracking sieht funktionierend aus, verdient aber
nichts – deshalb ist das eine harte Prüfung, kein Hinweis.

⚠️ **Sobald du die API nutzt, gilt etwas anderes:** Die Browse API liefert pro Artikel ein Feld
`itemAffiliateWebUrl` – die View-Item-URL, die die Affiliate-Tracking-ID enthält. Um Provisionen zu
erhalten, müssen EPN-Partner **diese** URL verwenden, um Käufer zum Angebot zu leiten. Ein
selbstgebauter Link auf `ebay.de/itm/...` ohne Tracking verdient nichts – derselbe Fehler wie
deine ursprünglichen `amazon.com`-Links.

---

## Schritt 6 – vor der Preisanzeige klären

Bevor wir eBay-Preise auf die Seite bringen, muss geprüft werden, wie lange eBay das Speichern von
Preisdaten erlaubt. Bei Amazon sind es 24 Stunden; eBay regelt das im API License Agreement.

**Nachlesen:** https://developer.ebay.com/join/api-license-agreement
(alternativ über developer.ebay.com → Join → Policies → API License Agreement)

Ohne diese Klärung keine Preise – sonst laufen wir in dieselbe Falle wie mit den Amazon-Preisen.

---

## Deine Zugangsdaten

**Keyset-Verwaltung:** https://developer.ebay.com/my/keys

- Die **Cert ID** ist das Client Secret. Wie ein Passwort behandeln, niemals in Screenshots,
  Chats, Repositories oder Commits.
- App ID und Dev ID sind weniger kritisch, gehören aber trotzdem nicht in ein öffentliches Repo.
- Alle drei später ausschließlich in `.env.local` (steht in `.gitignore`) und in den
  Vercel-Umgebungsvariablen, nie in `site.config.json` – die Datei wird eingecheckt.
- Falls die Cert ID doch mal sichtbar wird: auf der Keys-Seite gibt es **Rotate (Reset) Cert ID**.

## Sandbox

Auf der Keys-Seite kannst du ein Sandbox-Keyset anlegen. Dafür braucht es keine Freigabe – gut zum
Testen der Integration, während die Production-Bewerbung läuft. Sandbox-Daten sind Testdaten, keine
echten Angebote.

---

## Realistische Zeitschiene

| | |
|---|---|
| Heute | EPN-Bewerbung, Campaign ID |
| Parallel | Beiträge 4–7 schreiben (der eigentliche Hebel) |
| Nach EPN-Freigabe | Buy-API-Bewerbung + Growth Check einreichen |
| Nach API-Freigabe | Integration bauen, Preisregeln vorher klären |

Und die Erinnerung, die wehtut: eBay ersetzt die **3 Amazon-Verkäufe in 180 Tagen** nicht. Die
brauchst du über Amazon-Links, sonst wird das Amazon-Konto geschlossen. Ein zweites
Partnerprogramm hilft dabei nur, wenn es zusätzlichen Traffic bringt – und Traffic kommt aus
Inhalt, nicht aus Partnerprogrammen.
