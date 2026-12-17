# WabenWerk – Designsprache

Diese Datei legt fest, wie WabenWerk aussieht, sich bewegt und spricht. Jede neue Ansicht richtet sich danach.

## Genre: ruhig, mit Daten-Kern

WabenWerk ist ein Werkzeug. Man öffnet es am Bienenstand, oft mit Handschuhen, und will schnell etwas erledigen.
Deshalb gilt: **ruhige Oberfläche, eine Akzentfarbe, die Schrift trägt die Gestaltung.**
Wo Zahlen auftauchen (Varroa, Gewicht, Honig), gelten die Regeln des Daten-Genres: eine Hauptzahl, Farbe mit Bedeutung, und immer ein Satz, der sagt, was die Zahl bedeutet.

**Der besondere Moment:** die Ernte. Nach dem Eintragen füllt sich ein Honigglas, die Kilo zählen hoch, und die App zeigt das Honigjahr im Vergleich zum Vorjahr. Das ist der eine Bildschirm, den man herzeigen will. Sonst bleibt alles ruhig.

## Fünf Regeln

1. **Eine Aufgabe pro Bildschirm.** Die Hauptaktion ist groß und honigfarben hinterlegt (z. B. „Durchsicht starten“). Seltenes liegt hinter „Mehr“.
2. **Ein System.** Eine Schriftfamilie (Systemschrift), ein Icon-Satz (Lucide-Stil, 2 px Linie), ein Abstandsraster, ein Eckenradius pro Ebene.
3. **Farbe nur mit Bedeutung.** Grün = gut, Bernstein = beobachten, Rot = handeln. Navigation und Einstellungen sind neutral. Honiggelb ist der einzige Akzent.
4. **Bewegung wie echte Dinge.** Kurz, gedämpft und ohne Überschwingen, außer bei kleinen Erfolgsmomenten (Häkchen, Ernte). `prefers-reduced-motion` wird respektiert.
5. **Texte wie ein Mensch.** Kurze Sätze, du-Form, kein Amtsdeutsch. Sagen, was los ist und was jetzt zu tun ist.

## Farben

| Token | Hell | Verwendung |
|---|---|---|
| `--bg` | #F5F2ED | Hintergrund, warmes Papier |
| `--card` | #FFFFFF | Karten |
| `--ink` / `--ink2` / `--mute` | #1C1917 / #57534E / #8C857C | Text in drei Stufen |
| `--brand` | #1F1A14 | Hauptknopf, dunkel |
| `--honey` / `--honeyd` / `--honeyl` | #E5A12A / #A86E12 / #FBF1DC | einziger Akzent |
| `--ok` / `--warn` / `--bad` | Grün / Bernstein / Rot | nur für Zustände |

Die Farben der Eintragsarten (Durchsicht, Varroa, Behandlung …) sind Kategorien. Sie dürfen nur in der Stockkarte und bei den Aktionen auftauchen, nie als Dekoration.

## Schrift und Abstände

- Titel 27–34 px, fett, enge Laufweite. Abschnittsüberschriften 12 px in Versalien mit Sperrung.
- Zahlen groß und fett, Einheit klein und grau daneben (`52,5 kg`).
- Abstände in 4er-Schritten (4, 8, 12, 16, 20, 24). Karten mit 16 px Radius, Knöpfe mit 13 px.
- Tippflächen mindestens 44 px, Hauptknöpfe 48 px hoch.

## Komponenten

- **Karte:** weiß, weicher Schatten, keine Rahmen.
- **Liste (group / rowi / lrow):** Zeilen mit neutralem Icon-Feld, Chevron rechts.
- **Hauptaktion (cta):** heller Honig-Balken mit Honigrand, Symbol im kräftigen Honigkreis, Pfeil rechts. Einer pro Bildschirm. Keine Verläufe.
- **Lagesatz (coach):** ein Satz über dem Volk mit Farbe nach Zustand: Was ist los, was ist zu tun.
- **Bottom-Sheet:** für jede Eingabe; nach unten wegwischbar.
- **Toast:** kurze Bestätigung mit Symbol (Häkchen, Papierkorb, Warnung).

## Momente, die nicht vergessen werden dürfen

- **Leer:** Sagen, was hier später steht, und einen Knopf zum Anfangen geben. Nie nur „Keine Daten“.
- **Fehler:** Erklären, was passiert ist und was hilft. Nicht „Fehler“, sondern „Gerade kein Wetter, vermutlich kein Netz. Es kommt von selbst wieder.“
- **Erfolg:** Kurz bestätigen (Häkchen, Vibration). Die Ernte bekommt die große Bühne.
- **Warten:** Immer zeigen, was gerade passiert („Fotos werden eingepackt … 3 von 12“).

## Stimme

| Statt | Besser |
|---|---|
| Keine gültige Sicherungsdatei. | Das ist keine WabenWerk-Sicherung. Bitte die .json-Datei wählen, die beim Sichern entstanden ist. |
| Termin überfällig | seit 3 Tagen fällig |
| Varroa: behandeln | Zu viele Milben. Eine Behandlung planen. |
| 2 Warnungen | Bei 2 Völkern lohnt ein Blick. |

## Nicht machen

- Keine Verläufe, Emojis oder Deko-Farben ohne Bedeutung, außer im Startbild (Wabe, Wiese, Biene).
- Kein Lila oder Blau als Akzent.
- Keine zweite Hauptaktion auf demselben Bildschirm.
- Keine neuen Gesten erfinden. Vertraut sind: tippen, lange drücken, nach unten wischen, zurück.
