# Zargo – Designsprache

Diese Datei legt fest, wie Zargo aussieht, sich bewegt und spricht. Jede neue Ansicht richtet sich danach.

## Genre: ruhig, mit Daten-Kern

Zargo ist ein Werkzeug. Man öffnet es am Bienenstand, oft mit Handschuhen, und will schnell etwas erledigen.
Deshalb gilt: **ruhige Oberfläche, eine Akzentfarbe, die Schrift trägt die Gestaltung.**
App und Webseite (`info/`) sind eine Familie: gleiche Farben, gleiche Schriften, gleiche gezeichnete Beute auf Hügeln und Boden.
Wo Zahlen auftauchen (Varroa, Gewicht, Honig), gelten die Regeln des Daten-Genres: die Zahl zuerst, daneben Richtwert oder Vergleich, Farbe nur mit Bedeutung.

**Daten vor Rat:** Zargo zeigt Werte, Verläufe und Befunde. Was zu tun ist, entscheidet der Imker. Empfehlungen stehen klein darunter, sind als solche benannt und abschaltbar. Sie ändern nie den Zustand eines Volks.

**Der besondere Moment:** die Ernte. Nach dem Eintragen füllt sich ein Honigglas, die Kilo zählen hoch, und die App zeigt das Honigjahr im Vergleich zum Vorjahr. Das ist der eine Bildschirm, den man herzeigen will. Sonst bleibt alles ruhig.

## Fünf Regeln

1. **Eine Aufgabe pro Bildschirm.** Die Hauptaktion ist groß und honigfarben hinterlegt (z. B. „Durchsicht starten“). Seltenes liegt hinter „Mehr“.
2. **Ein System.** Zwei Schriften (Sora für Titel, Inter für Text), ein Icon-Satz (Lucide-Stil, 2 px Linie), ein Abstandsraster, ein Eckenradius pro Ebene.
3. **Farbe nur mit Bedeutung.** Grün = gut, Bernstein = beobachten, Rot = handeln. Navigation und Einstellungen sind neutral. Honiggelb ist der einzige Akzent.
4. **Bewegung wie echte Dinge.** Kurz, gedämpft und ohne Überschwingen, außer bei kleinen Erfolgsmomenten (Häkchen, Ernte). `prefers-reduced-motion` wird respektiert.
5. **Texte wie ein Mensch.** Kurze Sätze, du-Form, kein Amtsdeutsch. Sagen, was gemessen oder gesehen wurde, nicht, was zu tun ist.

## Marke

Die verbindliche Vorlage ist `zargo-brand/README.md`. Farben, Schriften und Radien kommen aus `zargo-brand/tokens/tokens.css`. Neue Regeln nutzen die `--z-*`-Rollen direkt. Die alten Kurznamen in `index.html` (`--bg`, `--ink`, `--honey` …) sind nur noch Verweise auf diese Rollen.

## Farben

| Rolle | Hell / Dunkel | Verwendung |
|---|---|---|
| `--z-bg` | #FBF6EC / #17130E | Hintergrund (Wachs bzw. Propolis) |
| `--z-surface` / `--z-surface-raised` | #FFFFFF / #231D16, #F2EADB / #2A231A | Karten, hervorgehobene Flächen |
| `--z-text` / `--z-text-muted` | #1E1A14 / #FBF6EC, #5C5244 / #B3A68F | Text |
| `--z-accent` | #E8A317 | Honig: Knöpfe, aktive Zustände. Text darauf immer `--z-on-accent` (#17130E) |
| `--z-accent-text` | #A06C0B / #EFBC45 | Links und Akzent-Text. Honig nie als Textfarbe auf hellem Grund |
| `--z-good` / `--z-warn` / `--z-critical` | Grün / Bernstein / Rot | nur für Zustände, z. B. Varroa-Ampel |
| `--z-queen-*` | Weiß, Gelb, Rot, Grün, Blau | Königinnen-Farbcode. Weiße Punkte mit `--z-line`-Kontur |

Dazu kommen in `index.html` vier Töne für Flächen, jeweils hell und dunkel:

| Rolle | Verwendung |
|---|---|
| `--boden` | Boden unter den Beuten, darauf stehen Kennzahlen und Befund |
| `--huegel-1` / `--huegel-2` | Hügel hinter dem Stand |
| `--schatten` | flacher Schlagschatten der Beuten und Gläser |
| `--feld` | ruhige Fläche für Symbolfelder, Tasten und Balken. Ersetzt graue Töne |

Die Farben der Eintragsarten (Durchsicht, Varroa, Behandlung …) sind Kategorien. Sie dürfen nur in der Stockkarte und bei den Aktionen auftauchen, nie als Dekoration. Gefärbt ist nur das Symbol, das Feld dahinter bleibt `--feld`.

Die Farben der Zargen sind Teil der Marke und bleiben immer honigfarben. Den Zustand eines Volks zeigt ein Punkt neben dem Namen, nie die Beute selbst.

Druckansichten (Bestandsbuch, Etiketten, Losbericht) bleiben auch im Dunkelmodus hell.

## Schrift und Abstände

- **Sora** 600 für Titel, Volksnamen, große Zahlen und die Zeile zum Stand (Laufweite −3 %). **Inter** für Fließtext, 16 px.
- Größen: 12 / 14 / 16 / 18 / 22 / 30 / 40 px. Abschnittsüberschriften Sora 600, 20 px.
- Normale Schreibweise überall, auch bei kleinen Beschriftungen und in teilbaren Bildern. Versalien nur im Startbild und auf dem Honigetikett.
- Kleine Beschriftungen und Hinweise 14 px, Badges 13 px. 12 px nur für die Leiste unten, Achsen und Maßeinheiten.
- Zahlen groß und fett, Einheit klein und grau daneben (`52,5 kg`).
- Abstände in 4er-Schritten. Radien: Knöpfe 14 px, Karten 18 px, Sheets 24 px, Badges als Pille.
- Tippflächen mindestens 44 px, Hauptknöpfe 48 px, Tasten der Schnell-Durchsicht 56 px.
- Schriften liegen lokal in `zargo-brand/fonts/`, kein Google-Fonts-Aufruf.

## Logo und Icons

- Zeichen: „Z-Stapel“. Drei Zargen bilden ein Z, die mittlere liegt schräg (30 Grad, wie die Kanten der gezeichneten Beuten), unten ist das Flugloch offen. Im Logo ist das Zeichen selbst das Z von „Zargo“, danach folgt nur „argo“. Logo-System in `zargo-brand/README.md`.
- Kopfzeile: `zargo-logo-light.svg` bzw. `-dark.svg` umgeschaltet über `data-theme`, 34 px hoch, mindestens 80 px breit.
- Das Zeichen steht auf der Grundlinie und ist so hoch wie ein großes Z. Es steht nie zusätzlich vor dem Logo. Wo nur das Zeichen Platz hat (App-Icon, Favicon, Etikett), steht es allein.
- Die gezeichneten Beuten bleiben Illustration (Begrüßung, Volk, Infoseite). Sie sind nicht das Logo.
- Keine gerenderten 3D-Bilder. Beute, Biene, Waben und Honigglas sind flache Zeichnungen aus Code. Stehen Beuten nebeneinander, liegen alle Schatten auf einer Ebene dahinter und enden vor der nächsten Beute.
- Druck (Bestandsbuch, Losbericht): immer `logo/svg/zargo-logo-einfarbig-schwarz.svg`, mindestens 20 mm breit.
- Logo-Dateien und Icons werden mit `?v=…` geladen (`index.html`, `sw.js`, `manifest.json`, `info/index.html`). Bei einer Änderung an den Dateien die Nummer überall erhöhen, sonst zeigt der Cache nach dem Update noch die alte Fassung.
- Benachrichtigungen: `icons/badge-96.png` (weißer Umriss, durchsichtiger Grund). Android nutzt nur die Form.
- App-Icon: Zeichen auf Propolis; Favicon: vereinfachtes Zeichen auf Propolis (`icons/`).
- Symbole im Lucide-Stil, 2 px Linie. Keine Emojis als Icons.

## Komponenten

- **Beute:** `beute(v)` zeichnet jedes Volk mit seinen Zargen: Bruträume aus den Stammdaten, Honigräume aus der letzten Durchsicht, höchstens sechs. Die Teile liegen als SVG-Symbole `#b-*` in `index.html` und sind dieselben wie auf der Webseite.
- **Spalten am PC (ab 980 px):** Startseite, Einstellungen und Imkerstil haben zwei unabhängige Spalten. Jeder Abschnitt kommt in die kürzere, Lücken in der Mitte gibt es nicht. Fällt auf der Startseite eine Karte weg, gleiten die anderen nach (`nachruecken()`).
- **Infos und Empfehlungen:** In den Einstellungen abschaltbar (`INFOS()`, `EMPF()`). `status()` liefert je Punkt Befund, Einordnung und Empfehlung getrennt. Neue Hinweise einer der beiden Gruppen zuordnen. Warnungen, Termine und Fristen bleiben immer sichtbar.
- **Varroa-Verlauf (`varroaCard`):** eine Achse, eine Linie. Gemüll und Prozent werden umgeschaltet, nie übereinandergelegt. Richtwert gestrichelt, Behandlungen als Fläche dahinter, Punkte in Ampelfarben. Darüber der Vergleich vor und nach der letzten Behandlung, darunter alle Werte als Tabelle. Über Pausen von mehr als 120 Tagen läuft keine Linie.
- **Volksstärke (`staerkeCard`):** besetzte Waben (`--st-wa`) und Brutwaben (`--st-br`) auf einer Achse, ein Jahr je Bild. Der Schnitt der anderen Völker auf derselben Beute läuft gestrichelt mit, ab zwei Völkern.
- **Auswertungen (`viewVergleich`):** vier Bereiche über Umschalter (vtabs): Völker, Behandlungen, Stände, Königinnen. Alles wird aus vorhandenen Einträgen gerechnet. Zu jedem Schnitt steht, aus wie vielen Werten er kommt. Unter „So wird gerechnet“ steht die Methode in ein bis zwei Sätzen. Milben pro Tag und Befall in Prozent bleiben getrennt.
- **Tabelle mit Tönung (stt):** eine Farbe, je kräftiger, desto höher. Der Wert steht immer in der Zelle.
- **Blätter mit eigenem Hauptknopf** (Abgleich, Liste übernehmen): kein zweites „Sichern“ im Kopf (`kopfOhne()`). Sie zeigen vor dem Knopf, was sich ändert.
- **Begrüßung (Startseite):** `zargo-greeting/` – Gruß, Wetter, die eigenen Völker als Reihe von Beuten, wie viele auffällig sind, das Jahr in drei Zahlen, Saisontipp. Daten kommen aus `fillGreet()` in `index.html`.
- **Kopf der Stockkarte (vkopf / vlage):** Name, Königin und Beute stehen auf dem Boden, darunter vier Kennzahlen, der Befund und die Hauptaktion. Danach kommen die Auswertungen, dann die Einträge.
- **Kennzahlen (werte, `kennz()`):** Name, große Zahl mit kleiner Einheit, darunter Richtwert, Veränderung oder Datum. Am Handy zwei, sonst vier nebeneinander. Ein farbiger Punkt steht nur an auffälligen Werten.
- **Karte:** `--z-surface`, weicher Schatten, keine Rahmen, keine farbigen Seitenränder.
- **Knopf:** Honig mit dunkler Schrift. Zweitknopf: Fläche mit Linie.
- **Liste (group / rowi / lrow):** Zeilen mit neutralem Icon-Feld, feine Trennlinie, Chevron rechts. In `lrow` steht das Symbol ohne Feld.
- **Hauptaktion (cta):** voller Honigknopf mit zwei Zeilen (Aktion, letzter Stand) und Pfeil rechts, 64 px hoch. Einer pro Bildschirm. Keine Verläufe.
- **Befund (befund):** der Zustand als Wort (Gut, Achtung oder Kritisch), darunter je Punkt eine Zeile: der Befund fett, die Einordnung normal. Schriftgröße 17 px. Die Empfehlung folgt in 15 px und grau.
- **Zeile zum Stand (satz):** große Zeile in Sora auf der Startseite, zum Beispiel „2 von 4 Völkern auffällig.“
- **Hinweisleiste (coach):** kurze Rückmeldung in Eingaben und Auswertungen, Farbe nach Zustand.
- **Badge (pill):** Text auf ruhiger Fläche ohne Punkt davor. Farbe nur bei Zuständen.
- **Auswahl:** Filter und Umschalter (fchips, yrs) markieren die Wahl mit dunkler Linie. Antworten in Eingaben (seg) werden honigfarben.
- **Leiste unten:** aktiver Bereich mit honigfarbener Pille hinter dem Symbol.
- **Fokus:** sichtbare Kontur in `--z-accent-text`.
- **Bottom-Sheet:** für jede Eingabe; nach unten wegwischbar.
- **Toast:** kurze Bestätigung mit Symbol (Häkchen, Papierkorb, Warnung). Jede Änderung bekommt einen, auch kleine Löschungen.
- **Rückgängig statt Nachfrage:** Löschen, Auflösen, Abschließen und Zurücksetzen passieren sofort, der Toast bietet sechs Sekunden lang „Rückgängig“. Fotos werden erst danach endgültig gelöscht. Eine Rückfrage vorher gibt es nur noch, wenn etwas ersetzt wird (Sicherung laden, alles löschen) oder eine Regel verletzt wird (Wartezeit, Wassergehalt).
- **Hinweisfenster:** Hinweise erscheinen im App-Fenster mit Warnsymbol und „OK“, nie als Browser-Meldung.
- **Zargo Pro:** Eine gesperrte Pro-Funktion öffnet ein Sheet, das sagt, was fehlt, was immer kostenlos bleibt und wie man freischaltet. Gespeicherte Daten werden nie gesperrt, Sicherung und Export bleiben immer frei. Fehler beim Schlüssel sagen konkret, was zu tun ist (unvollständig kopiert, abgelaufen …).

## Momente, die nicht vergessen werden dürfen

- **Leer:** Sagen, was hier später steht, und einen Knopf zum Anfangen geben. Nie nur „Keine Daten“.
- **Fehler:** Erklären, was passiert ist und was hilft. Nicht „Fehler“, sondern „Gerade kein Wetter, vermutlich kein Netz. Es kommt von selbst wieder.“
- **Erfolg:** Kurz bestätigen (Häkchen, Vibration). Die Ernte bekommt die große Bühne.
- **Warten:** Immer zeigen, was gerade passiert („Fotos werden eingepackt … 3 von 12“).
- **Speicher voll:** Feste Leiste oben mit „Jetzt sichern“, bis wieder gespeichert werden kann.
- **Kein Netz:** Kurz sagen, dass alles weiterläuft und nur Wetter und Karte warten.

## Stimme

| Statt | Besser |
|---|---|
| Keine gültige Sicherungsdatei. | Das ist keine Zargo-Sicherung. Bitte die .json-Datei wählen, die beim Sichern entstanden ist. |
| Termin überfällig | seit 3 Tagen fällig |
| Zu viele Milben. Eine Behandlung planen. | 12 Milben/Tag. Über dem Richtwert von 10. |
| Bei 2 Völkern lohnt ein Blick. | 2 von 4 Völkern auffällig. |
| Alles im grünen Bereich. | Alle Werte unauffällig. |

## Nicht machen

- Keine Verläufe, Emojis oder Deko-Farben ohne Bedeutung.
- Teilbare Bilder (Jahresrückblick, Steckbrief) nutzen denselben Kartenstil wie die App: Wachs-Hintergrund, weiße Karten mit feiner Linie, Zahlen in Sora. Flache Waben und die gezeichnete Biene sind die einzige Deko.
- Honiggläser zeigen Mengen. Auf der Honig-Seite zeichnet `glas(p)` ein flaches Glas, dessen Füllhöhe dem Anteil im Lager entspricht, im leeren Zustand bleibt es leer. Im Ernte-Fenster steigt der Honig im selben Glas. Auf dem Etikett sitzt das Zeichen.
- Startbild: die drei Zargen des Logos stapeln sich von unten nach oben, dann rückt das Zeichen als Z an seinen Platz und „argo“ kommt dazu. Nach 3,5 Sekunden ist die App da.
- Kein Lila oder Blau als Akzent.
- Keine zweite Hauptaktion auf demselben Bildschirm.
- Keine neuen Gesten erfinden. Vertraut sind: tippen, lange drücken, nach unten wischen, zurück.
