# Ideen-Liste WabenWerk

Gesammelte Ideen für später – noch nicht umgesetzt.

## Hardware / Marktlücke

### E-Paper-Stockkarte direkt an der Beute
*Aufgenommen: 16.12.2026*

**Lücke:** Eine robuste elektronische Stockkarte mit E-Paper-Display, die direkt an der Beute hängt, gibt es bisher nicht. Akkulose NFC-E-Paper-Etiketten gibt es nur allgemein (z. B. Waveshare 1,54″–4,2″, elektronische Preisschilder), nicht für Imker. Bestehende Lösungen sind nur NFC-Aufkleber oder QR-Codes, die eine App öffnen (BeeInTouch, Bienenvölker/iBeekeeper), oder teure Stockwaagen ohne Anzeige an der Beute.

**Idee:**
- Akkuloses NFC-E-Paper-Etikett (ca. 2,9″–4,2″) in wetterfestem Gehäuse (UV-beständig, IP65, Propolis-abweisend, zum Anschrauben oder als Magnet)
- Handy an die Beute halten → WabenWerk schreibt den aktuellen Stand aufs Display: Volksname, Königin (Jahr und Farbpunkt), letzte Durchsicht, Varroa-Ampel, laufende Behandlung mit Wartezeit, nächster Termin
- Gleichzeitig öffnet derselbe NFC-Chip die Stockkarte in der App
- Kein Akku und kein Funk nötig, also wartungsfrei und günstig
- Auf einen Blick am Stand sichtbar, auch für Vertretung, Vereinsstand oder Lehrbienenstand

**Offene Fragen:**
- Lassen sich die Etiketten über das Web (Web NFC, nur Android/Chrome) beschreiben, oder braucht es eine native App (iPhone: Core NFC)?
- Haltbarkeit des Displays bei Frost, Hitze und Sonne
- Stückkosten: Module ab ca. 15–40 € plus Gehäuse; Zielpreis für Imker?
- Mögliches Geschäftsmodell: Hardware-Set (z. B. 5 Etiketten) plus App

**Nächste Schritte zur Prüfung:**
1. Ein Waveshare NFC-E-Paper-Modul (2,9″ oder 4,2″) kaufen und testen, ob es sich aus dem Browser beschreiben lässt
2. Gehäuse-Prototyp (3D-Druck) einen Winter lang draußen testen
3. In Imkervereinen und Foren nach Interesse und Zahlungsbereitschaft fragen

## App-Funktionen

### NFC-Aufkleber an der Beute
Auf einem einfachen NFC-Aufkleber steht der Link zum Volk. Antippen öffnet die Stockkarte, wie heute schon der QR-Code.

### Stockwaagen-Import
Gewicht automatisch in die Stockkarte übernehmen. Am einfachsten über BEEP (offene REST-API, api.beep.nl). Für Wolf ApiGraph oder BroodMinder höchstens als CSV-Import.
