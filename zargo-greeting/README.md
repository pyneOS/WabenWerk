# Zargo – neue Begrüßungskarte (Kombi 3 + 2, Variante B „Wabe mit Honig“)

Ersetzt die bisherige „Guten Tag“-Karte (Blumenwiese, Wabenmuster, drei Zahlen) auf dem Startbildschirm.

**Aufbau von oben nach unten:**
1. Gruß nach Tageszeit („Guten Morgen / Tag / Abend, Alex“) und Datum, rechts ein Wetter-Chip mit Temperatur und Stand.
2. Die Honigernte des laufenden Jahres als große Zahl, daneben eine gerenderte Wabe mit Honig, die rechts aus der Karte läuft.
3. Der Saisontipp des Monats in einer kleinen Fläche.
4. Die Völker als kleine Waben mit Königinnenfarbe, die Anzahl der Völker und die Anzahl der Behandlungen im Jahr.

`preview.png` zeigt die Karte im Dunkel- und Hellmodus sowie im Leerzustand. `preview.html` lässt sich direkt im Browser öffnen.

## Dateien

```
zargo-greeting/
├── README.md            diese Anleitung
├── greeting-card.js     renderGreetingCard(container, data, options) – reines JS, kein Framework
├── greeting-card.css    Styles, nutzt die --z-* Variablen aus tokens.css
├── assets/
│   ├── honey-comb.webp  Wabe mit Honig (Standard), 720 px, 31 KB, transparent
│   └── honey-gem.webp   Honig-Juwel (Alternative), 720 px, 26 KB
├── preview.html         Vorschau mit Beispieldaten
├── preview.png          Screenshot der Vorschau
├── tokens/, fonts/      Kopie aus dem Markenpaket, nur für preview.html
```

Voraussetzung im Projekt: `zargo-brand/tokens/tokens.css` und `fonts.css` sind eingebunden (Markenpaket).

## Datenvertrag

```js
renderGreetingCard(document.getElementById('greeting'), {
  name: 'Alex',                     // Vorname aus den Einstellungen; leer → nur „Guten Tag“
  honeyKg: 97.5,                     // Summe aller Ernte-Einträge mit Datum im laufenden Jahr, in kg
  colonies: [                        // aktive Völker (nicht aufgelöst/verkauft), Reihenfolge wie Völkerliste
    { name: 'Volk 1', queenYear: 2025 },
    { name: 'Volk 2', queenYear: null }   // Jahrgang unbekannt → leere Wabe
  ],
  treatments: 3,                     // Behandlungen im laufenden Jahr laut Bestandsbuch
  weather: { tempC: 2, place: 'Garten' },   // aktuelles Wetter am ersten/Standard-Stand; null → Chip ausblenden
  seasonTip: { title: 'Winterruhe', text: 'Brutfreie Völker jetzt restentmilben, sonst Ruhe lassen.' }  // null → ausblenden
}, {
  variant: 'comb',                   // Standard. 'gem' = Honig-Juwel
  href: '#/jahr',                    // optional: ganze Karte öffnet die Jahresübersicht
  assetBase: 'assets/'               // Pfad zu den WebP-Bildern
});
```

Verhalten, das schon eingebaut ist:
- Kein Honig im Jahr → „Noch keine Ernte“ statt „0 kg“.
- Mehr als 6 Völker → 6 Waben und „+n“.
- Königinnenfarbe nach internationalem Code aus der Endziffer des Jahrgangs; jede Wabe hat ein Screenreader-Label („Volk 1, Königin 2025 (Blau)“).
- Alle Texte werden per `textContent` gesetzt, Nutzereingaben können kein HTML einschleusen.
- Dunkelmodus folgt `prefers-color-scheme` und `data-theme` wie `tokens.css`.

---

## Auftrag für Claude Code

Kopiere den Ordner `zargo-greeting/` ins Projekt-Root und gib Claude Code diesen Text:

> Ersetze die „Guten Tag“-Karte auf dem Startbildschirm durch die neue Begrüßungskarte aus `zargo-greeting/`. Lies zuerst `zargo-greeting/README.md` und sieh dir `zargo-greeting/preview.png` an.
>
> 1. **Alte Karte entfernen:** Markup, CSS und JS der bisherigen Karte (Blumenwiese, Wabenmuster-Hintergrund, Biene, Großbuchstaben-Datum, drei Zahlen) löschen, inklusive nicht mehr genutzter Bilder/SVGs. Den Rest des Startbildschirms („Zu erledigen“, Stände, Völkerliste, „Stand durchsehen“) nicht verändern.
> 2. **Einbinden:** `greeting-card.css` nach `tokens.css` laden, `greeting-card.js` vor dem Code, der den Startbildschirm aufbaut. Die Bilder aus `zargo-greeting/assets/` in den bestehenden Bildordner verschieben und `assetBase` passend setzen. `tokens/`, `fonts/` und `preview.*` aus `zargo-greeting/` werden im Projekt nicht gebraucht – nicht einbinden.
> 3. **Daten anschließen:** An der Stelle, wo die alte Karte gerendert wurde, `renderGreetingCard(container, data, { variant: 'comb', href: <Route der Jahresübersicht> })` aufrufen. Die Werte aus den vorhandenen Modulen holen, nichts neu erfinden:
>    - `name`: Vorname aus den Einstellungen (falls vorhanden),
>    - `honeyKg`: Summe der Ernte-Einträge des laufenden Kalenderjahres (gleiche Quelle wie das bisherige „Honig 2026“),
>    - `colonies`: aktive Völker mit Königinnen-Jahrgang (gleiche Quelle wie die Königinnen-Farbpunkte in der Völkerliste),
>    - `treatments`: Anzahl der Behandlungen im laufenden Jahr (gleiche Quelle wie das bisherige „3 Behandlungen“ bzw. Bestandsbuch),
>    - `weather`: aus dem vorhandenen Open-Meteo-Modul, nur wenn ein gültiger, gecachter Wert vorliegt; offline oder ohne Daten `null`,
>    - `seasonTip`: aus dem vorhandenen Saisontipp des Monats, aufgeteilt in kurzen Titel und einen Satz; wenn nur ein Text existiert, `title` weglassen.
> 4. **Aktualisieren:** Karte neu rendern, wenn sich Ernte, Völker, Behandlungen oder das Wetter ändern und wenn die App aus dem Hintergrund zurückkommt (Tageszeit-Gruß).
> 5. **Service Worker:** `honey-comb.webp`, `greeting-card.css` und `greeting-card.js` in den Precache aufnehmen, Cache-Version erhöhen.
> 6. **Prüfen:** Hell- und Dunkelmodus, schmale Geräte (320 px Breite), 0 kg Honig, 1 Volk, mehr als 6 Völker, offline ohne Wetter, langer Vorname. Text darf das Wabenbild nicht überdecken. Melde mir, welche Datenquellen du verwendet hast.

## Wechsel zur Juwel-Variante

`variant: 'gem'` setzen und `honey-gem.webp` statt `honey-comb.webp` cachen. Sonst ändert sich nichts.

## Bild-Master

Die 4K-PNG-Master der Wabe und des Juwels liegen in `zargo-honig.zip` (vorige Lieferung), falls später ein größeres Format gebraucht wird (Store-Screenshots, Website).
