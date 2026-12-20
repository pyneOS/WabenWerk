# Zargo – Designsprache

Diese Datei legt fest, wie Zargo aussieht, sich bewegt und spricht. Jede neue Ansicht richtet sich danach.

## Genre: ruhig, mit Daten-Kern

Zargo ist ein Werkzeug. Man öffnet es am Bienenstand, oft mit Handschuhen, und will schnell etwas erledigen.
Deshalb gilt: **ruhige Oberfläche, eine Akzentfarbe, die Schrift trägt die Gestaltung.**
Wo Zahlen auftauchen (Varroa, Gewicht, Honig), gelten die Regeln des Daten-Genres: eine Hauptzahl, Farbe mit Bedeutung, und immer ein Satz, der sagt, was die Zahl bedeutet.

**Der besondere Moment:** die Ernte. Nach dem Eintragen füllt sich ein Honigglas, die Kilo zählen hoch, und die App zeigt das Honigjahr im Vergleich zum Vorjahr. Das ist der eine Bildschirm, den man herzeigen will. Sonst bleibt alles ruhig.

## Fünf Regeln

1. **Eine Aufgabe pro Bildschirm.** Die Hauptaktion ist groß und honigfarben hinterlegt (z. B. „Durchsicht starten“). Seltenes liegt hinter „Mehr“.
2. **Ein System.** Zwei Schriften (Sora für Titel, Inter für Text), ein Icon-Satz (Lucide-Stil, 2 px Linie), ein Abstandsraster, ein Eckenradius pro Ebene.
3. **Farbe nur mit Bedeutung.** Grün = gut, Bernstein = beobachten, Rot = handeln. Navigation und Einstellungen sind neutral. Honiggelb ist der einzige Akzent.
4. **Bewegung wie echte Dinge.** Kurz, gedämpft und ohne Überschwingen, außer bei kleinen Erfolgsmomenten (Häkchen, Ernte). `prefers-reduced-motion` wird respektiert.
5. **Texte wie ein Mensch.** Kurze Sätze, du-Form, kein Amtsdeutsch. Sagen, was los ist und was jetzt zu tun ist.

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

Die Farben der Eintragsarten (Durchsicht, Varroa, Behandlung …) sind Kategorien. Sie dürfen nur in der Stockkarte und bei den Aktionen auftauchen, nie als Dekoration.

Druckansichten (Bestandsbuch, Etiketten, Losbericht) bleiben auch im Dunkelmodus hell.

## Schrift und Abstände

- **Sora** 600/700 für Titel, Volksnamen, große Zahlen und die Wortmarke (Laufweite −3 %). **Inter** für Fließtext, 16 px.
- Größen: 12 / 14 / 16 / 18 / 22 / 30 / 40 px. Abschnittsüberschriften 13 px in Versalien mit Sperrung.
- Zahlen groß und fett, Einheit klein und grau daneben (`52,5 kg`).
- Abstände in 4er-Schritten. Radien: Knöpfe 14 px, Karten 18 px, Sheets 24 px, Badges als Pille.
- Tippflächen mindestens 44 px, Hauptknöpfe 48 px, Tasten der Schnell-Durchsicht 56 px.
- Schriften liegen lokal in `zargo-brand/fonts/`, kein Google-Fonts-Aufruf.

## Logo und Icons

- Zeichen: Beute aus drei Zargen mit Walnuss-Deckel (Markenpaket v2, Logo-System in `zargo-brand/README.md`).
- Kopfzeile: `zargo-logo-light.svg` bzw. `-dark.svg` (quer, ohne Biene), umgeschaltet über `data-theme`, mindestens 96 px breit. Unter 48 px keine Biene.
- Schriftzug steht mittig neben der Beute (Mitte der Versalhöhe = Mitte der Beute), nicht auf der Unterkante. So in allen queren Logo-Dateien, im Startbild und auf der Infoseite.
- Druck (Bestandsbuch, Losbericht): immer `logo/svg/zargo-logo-einfarbig-schwarz.svg`, mindestens 20 mm breit.
- App-Icon: 3D-Beute auf Propolis; Favicon: flache Beute (`icons/`).
- Symbole im Lucide-Stil, 2 px Linie. Keine Emojis als Icons.

## Komponenten

- **Begrüßungskarte (Startseite):** `zargo-greeting/` – Gruß, Wetter, Honig des Jahres mit Wabenbild, Saisontipp, Völker als Waben mit Königinnenfarbe. Daten kommen aus `fillGreet()` in `index.html`.
- **Karte:** `--z-surface`, weicher Schatten, keine Rahmen, keine farbigen Seitenränder.
- **Knopf:** Honig mit dunkler Schrift. Zweitknopf: Fläche mit Linie.
- **Liste (group / rowi / lrow):** Zeilen mit neutralem Icon-Feld, Chevron rechts.
- **Hauptaktion (cta):** heller Honig-Balken mit Honigrand, Symbol im kräftigen Honigkreis, Pfeil rechts. Einer pro Bildschirm. Keine Verläufe.
- **Lagesatz (coach):** ein Satz über dem Volk mit Farbe nach Zustand: Was ist los, was ist zu tun.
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
| Varroa: behandeln | Zu viele Milben. Eine Behandlung planen. |
| 2 Warnungen | Bei 2 Völkern lohnt ein Blick. |

## Nicht machen

- Keine Verläufe, Emojis oder Deko-Farben ohne Bedeutung.
- Teilbare Bilder (Jahresrückblick, Steckbrief) nutzen denselben Kartenstil wie die App: Wachs-Hintergrund, weiße Karten mit feiner Linie, Zahlen in Sora. Die Renders (Wabe, Biene) sind die einzige Deko.
- Honiggläser (leer, halbvoll, voll) zeigen Mengen: Das Ernte-Fenster füllt das leere Glas, die Honig-Seite zeigt den Lagerstand, der leere Zustand das leere Glas.
- Startbild: die gerenderte Beute erscheint, dann schrumpft die Beute deckungsgleich in die flache Beute des Logos und die Schrift kommt dazu.
- Kein Lila oder Blau als Akzent.
- Keine zweite Hauptaktion auf demselben Bildschirm.
- Keine neuen Gesten erfinden. Vertraut sind: tippen, lange drücken, nach unten wischen, zurück.
