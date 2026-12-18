<p align="center"><img src="zargo-brand/logo/zargo-logo-light.svg" alt="Zargo" width="420"></p>

# Zargo – die digitale Stockkarte für Imker

*Früher WabenWerk.*

Offline-fähige Web-App (PWA) für Hobby- und Nebenerwerbs-Imker. Kein Konto, keine Cloud: alle Daten bleiben auf dem eigenen Gerät.

**Vorstellung:** https://pyneos.github.io/WabenWerk/info/

## Funktionen
- **Völker & Bienenstände** – mit Königinnen-Jahrgang und internationalem Farbcode
- **Stockkarte** – Durchsicht, Varroa-Kontrolle, Behandlung, Fütterung, Ernte, Notizen
- **Varroa-Ampel & Verlauf** – Gemüllwindel, Auswaschung oder Puderzucker, mit monatlichen Richtwerten
- **Bestandsbuch über Tierarzneimittel** (Art. 108 VO (EU) 2019/6) – automatisch geführt, Druck/PDF und CSV-Export
- **Hinweise** – Schwarmstimmung, weisellos?, Futter knapp, Durchsicht fällig
- **Saisontipp** für jeden Monat
- **Termine & Kalender** – Schwarmkontrolle, Varroa-Kontrolle, Behandlungsende, Wartezeit; Export als .ics mit Erinnerung
- **Durchsicht diktieren** – Spracheingabe füllt Königin, Stifte, Weiselzellen, Waben, Sanftmut und Futter automatisch aus
- **Wetter am Bienenstand** (Open-Meteo) – Durchsicht-, Flug- und Behandlungswetter
- **QR-Etiketten & Scanner** – Code an die Beute, scannen öffnet die Stockkarte
- **Jahresübersicht** pro Volk und **Völker-Vergleich** mit Nachzucht-Empfehlung
- **Bienenstände & Karte** (OpenStreetMap) mit Trachten und **Wanderung**
- **Bestandsbuch als PDF** mit Unterschriftsfeldern
- **Sicherung** über das Teilen-Menü (z. B. iCloud Drive) mit Erinnerung
- **Tierseuchenkasse** – Erinnerung an die jährliche Meldung und fertiger Meldetext
- **Schnell-Durchsicht** – große Tasten, mit den Werten der letzten Durchsicht vorausgefüllt
- **Stand-Durchsicht am Stück** – alle Völker eines Stands nacheinander, mit Fortschritt und Zusammenfassung
- **Ableger & Schwärme** – legen neue Völker an, mit Stammbaum (Herkunft & Nachkommen)
- **Königinnenzucht** – Zuchtkalender für Umlarven, Nachschaffung, Weiselzelle oder zugesetzte Königin mit Erinnerungen
- **Honig-Lose & Etiketten** – Abfüllung aus Ernten mit Losnummer und MHD, Etiketten mit Pflichtangaben (10 pro A4, Druck/PDF)
- **Vorbestellungen** – reservierte Gläser mit Abholtermin, beim Abholen direkt ins Verkaufsbuch
- **Material-Lager** – Zargen, Rähmchen, Mittelwände, Gläser … mit Mindestmenge und Warnung, Gläser/Deckel werden beim Abfüllen abgebucht
- **Volk-Steckbrief** – schöne Karte als Bild zum Teilen
- **Verkaufsbuch** – Verkäufe mit Lagerbestand, Umsatz pro Jahr und CSV-Export
- **Beuten & Waben** – Beuten und Zargen im Einsatz, Wabenlager (Mittelwände, Leer-, Futter-, Altwaben, Wachs) mit automatischer Buchung, Wabenerneuerung pro Volk, Wachsmotten-Erinnerung
- **Stockwaage** – Gewichtskurve pro Volk mit Ernte- und Fütterungsmarken, manueller Eintrag und CSV-Import
- **Tracht-Erkennung** – erkennt aus der Gewichtskurve Tracht (mit Hinweis „Honigraum geben?“) und Trachtlücken
- **Einfütterungs-Rechner** – Futtervorrat aus Gewicht und Leergewicht, fehlende Futtermenge, Übersicht aller Völker
- **Fotos zur Durchsicht** – Fotos an Durchsicht, Varroa-Kontrolle und Notiz, lokal gespeichert und in der Sicherung enthalten
- **Trachtkalender** – was blüht wann am Stand, angepasst an Breitengrad und Höhe; lernt aus deinen Beobachtungen
- **Mein Imkerstil** – Funktionen, Durchsicht-Felder (z. B. Weiselzellen, Gewicht, Pollen), Varroa-Methoden, eigene Behandlungsmittel, Futterarten und Honigsorten ein- und ausblenden
- Hell-/Dunkelmodus

## Status
Prototyp. Varroa-Richtwerte dienen nur der Orientierung – regionale Empfehlungen der Bieneninstitute haben Vorrang.

## Credits
- Button „Durchsicht starten“ (Form) adaptiert von [Uiverse.io](https://uiverse.io) (satyamchaudharydev), MIT-Lizenz.
- Icons: [Lucide](https://lucide.dev) (ISC-Lizenz), Bienenbeute, Honigglas und Wabe eigene Zeichnungen im selben Stil.
- Bibliotheken in `vendor/`: qrcode-generator (MIT), jsQR (Apache-2.0), Leaflet (BSD-2-Clause) – siehe `vendor/README.txt`.
- Schriften: Sora und Inter (SIL Open Font License), lokal in `zargo-brand/fonts/`.
- Wetter: [Open-Meteo](https://open-meteo.com) (CC BY 4.0), Karten: © OpenStreetMap-Mitwirkende.
