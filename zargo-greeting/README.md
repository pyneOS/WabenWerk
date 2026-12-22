# Zargo – Begrüßung auf der Startseite

Zeigt den eigenen Bienenstand: Jedes Volk steht als Beute auf den Hügeln, darunter steht, wie viele Völker auffällig sind.

**Aufbau von oben nach unten:**
1. Gruß nach Tageszeit und Datum, rechts Temperatur und Stand.
2. Die Völker als Reihe von Beuten mit ihrer Zahl an Zargen. Antippen öffnet die Stockkarte. Ein Punkt neben dem Namen zeigt Achtung oder kritisch.
3. Eine Zeile zum ganzen Stand („2 von 4 Völkern auffällig.“), darunter das Jahr in drei Zahlen (Honig, Völker, Behandlungen). Antippen öffnet den Jahresrückblick.
4. Der Saisontipp des Monats.

Ohne Völker erscheinen nur Gruß und Saisontipp.

## Dateien

```
zargo-greeting/
├── README.md            diese Anleitung
├── greeting-card.js     renderGreetingCard(container, data, options) – reines JS, kein Framework
└── greeting-card.css    Styles
```

Voraussetzungen: `zargo-brand/tokens/tokens.css` und `fonts.css`, dazu aus `index.html` die Farben `--boden`, `--huegel-1`, `--huegel-2`, `--schatten`, die Klasse `.satz` und die SVG-Symbole `#b-*` der Beute.

## Versionsnummer

`index.html` und `sw.js` laden beide Dateien mit `?v=…`. Bei jeder Änderung an JS oder CSS die Zahl an allen vier Stellen erhöhen. Sonst zeigt die App beim ersten Öffnen nach einem Update die neue Seite mit der alten Karte aus dem Zwischenspeicher.

## Datenvertrag

```js
renderGreetingCard(document.getElementById('greeting'), {
  name: 'Alex',                    // Vorname aus den Einstellungen; leer → nur „Guten Tag“
  honeyKg: 97.5,                    // Summe aller Ernten im laufenden Jahr, in kg
  treatments: 3,                    // Behandlungen im laufenden Jahr laut Bestandsbuch
  colonies: [                       // aktive Völker, Reihenfolge wie in der Völkerliste
    { name: 'Volk 1', href: '#/volk/1', level: 'warn', boxes: 3 }   // level: '', 'ok', 'info', 'warn', 'bad'; boxes: 1–6
  ],
  message: { strong: '2 von 4 Völkern auffällig.', text: 'Volk 1 und Volk 3.' },   // null → ausblenden
  weather: { tempC: 2, place: 'Garten' },   // null → ausblenden
  seasonTip: { title: 'Winterruhe', text: 'Brutfreie Völker jetzt restentmilben.' }     // null → ausblenden
}, {
  href: '#/rueckblick'              // Ziel der Jahreszahlen
});
```

Die Werte liefert `fillGreet()` in `index.html`: Zustand aus `status(v)`, Zargen aus `zargen(v)`, Zeile zum Stand aus `greetSatz()`.

## Verhalten

- Bis vier Völker stehen nebeneinander. Bei mehr Völkern lässt sich die Reihe auf dem Handy seitlich wischen, die nächste Beute ist angeschnitten.
- Der Zusatz in Anführungszeichen („Linde“) fällt in der Reihe weg, damit der Name passt. Heißen zwei Völker ohne ihn gleich, steht in der Zeile zum Stand der volle Name. In der Liste steht er immer.
- Völker mit Zustand haben ein Screenreader-Label („Volk 3, Achtung“).
- Alle Texte werden per `textContent` gesetzt, Nutzereingaben können kein HTML einschleusen.
- Dunkelmodus und `prefers-reduced-motion` werden berücksichtigt.
