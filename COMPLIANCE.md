# Amazon-Partnerprogramm: die zwei Hürden und was daraus folgt

Recherchestand 18.08.2026. Quellen: Associates Central (Creators API, Kontoinaktivität,
Überprüfungsverfahren), Richtlinien für das Partnerprogramm auf partnernet.amazon.de.

## Zwei Hürden, die oft verwechselt werden

Es sind zwei getrennte Anforderungen mit unterschiedlichen Zahlen und unterschiedlichen Folgen:

| | Hürde 1: Konto behalten | Hürde 2: API-Zugang |
|---|---|---|
| Anforderung | **3 qualifizierte Verkäufe in 180 Tagen** ab Anmeldung | **10 qualifizierte Verkäufe in den letzten 30 Tagen** |
| Folge bei Nichterfüllung | Bewerbung wird zurückgezogen, Konto geschlossen. Neubewerbung ist möglich. | Kein Zugang zur Creators API, also dauerhaft keine Preisanzeige. |
| Zusätzlich | Manuelle Prüfung aller angegebenen Seiten. Verlangt werden „starke Originalinhalte", Faustregel **mindestens 10 Beiträge**, öffentlich zugänglich. | Anmeldung im Partnerprogramm des Zielmarktplatzes, Registrierung über Associates Central, eigene Zugangsdaten. |

Die 3 Verkäufe entscheiden also über die Existenz des Kontos, die 10 über die Preisanzeige. Für
DealAdler heißt das: Hürde 1 ist die dringende, Hürde 2 die spätere.

Wichtig an Hürde 1 ist der zweite Teil: bei der Prüfung schaut sich Amazon die Seite an und
erwartet eigene Inhalte im Umfang von etwa zehn Beiträgen. Eine Seite, die nur aus Produktkarten
besteht, fällt bei dieser Prüfung durch – selbst mit drei Verkäufen. Redaktioneller Inhalt ist
damit keine Marketing-Kür, sondern Zulassungsvoraussetzung.

## Preise darfst du derzeit nicht anzeigen

Die Richtlinien erlauben, Produktwerbungsinhalte (alles außer Bildern) maximal **24 Stunden**
zwischenzuspeichern. Danach müssen sie über eine Anfrage an die Creators API bzw. einen neuen
Datenfeed aktualisiert und neu dargestellt werden. Einzelne ASINs darfst du dagegen unbegrenzt
speichern.

Praktische Folge: ein Preis auf der Seite muss aus der API stammen und jünger als 24 h sein.
Selbst recherchierte Preise sind nicht zulässig – auch nicht mit „Stand"-Hinweis, auch nicht als
„ab ca.".

**Das betrifft auch Sternebewertungen und Rezensionszahlen.** Auch das sind
Produktwerbungsinhalte. Deshalb speichert `data/deals.json` sie nicht mehr, und `npm run check`
bricht ab, wenn die Felder gefüllt sind.

**Umsetzung im Code:** `NEXT_PUBLIC_SHOW_PRICES` ist standardmäßig `false`. Selbst bei `true` zeigt
`lib/rules.js` einen Preis nur, wenn `priceSource === 'creators-api'` und `fetchedAt` jünger als
24 h ist. 17 Tests deckeln diese Logik ab, `npm run check` blockt den Build bei Verstößen, und der
Ratgeber-Ordner wird zusätzlich auf Eurobeträge im Text durchsucht.

## Was ohne API geht

- ASIN und Partner-Link: unbegrenzt speicherbar, per SiteStripe von der Produktseite holen
- Produktbilder: über die Amazon-Bild-URL einbinden, nicht auf den eigenen Server kopieren
- Eigene redaktionelle Texte: unbeschränkt – und laut Prüfkriterien ohnehin verlangt
- Mehrere Tracking-IDs pro Platzierung: erlaubt und der einzige Weg, ohne API zu erkennen, welche
  Seite verkauft

## Weitere Fallstricke

- Partner-Links gehören nicht in Newsletter, PDFs oder Apps, nur auf die angemeldete Website
- Der Provisionshinweis muss sichtbar sein (Footer, Impressum, jeder Ratgeber)
- Das Tag muss zum Marktplatz passen: `-21` gehört zu amazon.de
- Eigenkäufe zählen nicht als qualifizierte Verkäufe
- Stornierte und zurückgegebene Bestellungen zählen ebenfalls nicht
