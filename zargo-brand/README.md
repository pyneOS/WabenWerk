# Zargo – Markenpaket v3.1

Zargo ist der neue Name der App (vorher **WabenWerk**): die digitale Stockkarte für Imker. Eine offline-fähige Web-App (PWA) ohne Konto und ohne Cloud.

Dieses Paket enthält alles, was für den Umbau gebraucht wird: Logo, App-Icons, Farben für Hell- und Dunkelmodus, Schriften und Regeln. Die Anleitung für Claude Code steht ganz unten.

## Inhalt

```
zargo-brand/
├── README.md
├── logo/
│   ├── svg/      Vektor-Master: alle Logo-Fassungen (siehe Logo-System)
│   ├── zargo-logo-light.svg / zargo-logo-dark.svg     = Kopfzeilen-Logo
│   ├── zargo-mark-light.svg / zargo-mark-dark.svg     = Bildmarke
│   └── zargo-wordmark-light.svg / -dark.svg           = nur Schriftzug
├── icons/        App-Icons, maskable Icons, Favicon, Symbol für Benachrichtigungen
├── tokens/       tokens.css, tokens.json, fonts.css
├── fonts/        Sora, Inter (WOFF2, SIL OFL)
└── alt/          frühere Fassungen, nicht mehr verwenden: `logo/` (v2, isometrische Beute), `zeichen-vor-dem-namen/` (v3)
```

Die Dateinamen in `logo/` (oberste Ebene) und `icons/` sind dieselben wie in Paket v2.

## Das Logo

**Zeichen „Z-Stapel“:** drei Zargen übereinander bilden ein Z. Die mittlere liegt schräg, die untere hat ein offenes Flugloch.
**Logo:** Das Zeichen ist das Z, danach folgt „argo“ in Sora Bold, Laufweite −4 %.

### Logo-System – welche Fassung wofür

| Fassung | Datei (`logo/svg/`) | Einsatz | Mindestgröße |
|---|---|---|---|
| Logo | `zargo-logo-quer-fuer-…-grund.svg` | Standard: Kopfzeile, Infoseite, Präsentationen | 80 px Breite |
| Bildmarke | `zargo-bildmarke-fuer-…-grund.svg` | Zeichen ohne Schrift, quadratische Flächen, Social-Media-Profil | 33 px Höhe |
| Bildmarke klein | `zargo-bildmarke-klein-fuer-…-grund.svg` | Zeichen bis 32 px: breitere Fugen, schlankere Balken | 16 px Höhe |
| Favicon | `icons/favicon.svg` | Browser-Tab, Lesezeichen | 16 px |
| Einfarbig schwarz/weiß | `…-einfarbig-schwarz.svg`, `…-einfarbig-weiss.svg` | Honig-Etiketten, Druck des Bestandsbuchs, Stempel, Prägung | 20 mm Breite |

### Aufbau und Abstände

- Maßeinheit **x** = Versalhöhe des „Z“.
- Das Zeichen ist genau 1 x hoch und steht auf der Grundlinie.
- Zeichen im Raster 40 × 40: Zarge 10, Fuge 2, schräge Zarge 16 hoch mit 30 Grad, Flugloch 12 × 4.
- Abstand Zeichen → „a“ = 0,1 x, wie zwischen Buchstaben.
- **Schutzzone:** rundum mindestens 1 x frei. Keine Texte, Kanten oder Bilder darin.

### Farben im Logo

| Teil | Auf hellem Grund | Auf dunklem Grund |
|---|---|---|
| Obere und untere Zarge | `#E8A317` Honig | `#E8A317` Honig |
| Schräge Zarge | `#C98A0E` | `#F5D27A` |
| Schriftzug | `#17130E` | `#FBF6EC` |

### Nicht erlaubt

- Logo verzerren, drehen oder spiegeln.
- Das Zeichen zusätzlich vor das Logo setzen.
- Farben ändern oder Verläufe, Schatten oder Konturen hinzufügen.
- Das farbige Logo auf unruhige Fotos setzen. Dort die einfarbige Fassung auf einer ruhigen Fläche verwenden.
- Den Schriftzug in einer anderen Schrift setzen oder nachbauen. Immer die SVG-Datei nehmen.

### App-Icon

- Zeichen auf Propolis (`#17130E`), 56 % der Kantenlänge, mittig. Das System rundet die Ecken selbst.
- Maskable Icons (Android und PWA): Zeichen auf 47 % verkleinert. Damit liegt alles in der Kreis-Zone, die nie abgeschnitten wird.
- `badge-96.png`: weißer Umriss auf durchsichtigem Grund für Benachrichtigungen auf Android.

## Farben

Honig ist der einzige Akzent. Propolis und Wachs sind der Grund.

| Name | Hex | Verwendung |
|---|---|---|
| Honig | `#E8A317` | Buttons, aktive Zustände, Bildmarke. Text darauf immer `#17130E`. |
| Propolis | `#17130E` | Hintergrund Dunkelmodus, Text Hellmodus |
| Wachs | `#FBF6EC` | Hintergrund Hellmodus, Text Dunkelmodus |
| Beute | `#2A231A` | Erhöhte Flächen im Dunkelmodus |

### Rollen in Hell und Dunkel

| Rolle | CSS-Variable | Hell | Dunkel |
|---|---|---|---|
| Hintergrund | `--z-bg` | `#FBF6EC` | `#17130E` |
| Karte | `--z-surface` | `#FFFFFF` | `#231D16` |
| Fläche erhöht | `--z-surface-raised` | `#F2EADB` | `#2A231A` |
| Linie | `--z-line` | `#E3D8C4` | `#3B342A` |
| Text | `--z-text` | `#1E1A14` | `#FBF6EC` |
| Text gedämpft | `--z-text-muted` | `#5C5244` | `#B3A68F` |
| Akzent (Fläche) | `--z-accent` | `#E8A317` | `#E8A317` |
| Akzent (Text, Links) | `--z-accent-text` | `#A06C0B` | `#EFBC45` |
| Text auf Akzent | `--z-on-accent` | `#17130E` | `#17130E` |
| Hinweis-Fläche | `--z-hint-bg` / `--z-hint-text` | `#FAE7B3` / `#4D350A` | `#3A2C12` / `#F5D27A` |
| Gut | `--z-good` / `--z-good-bg` | `#2F7A4B` / `#E1EFE5` | `#7CC596` / `#1E3326` |
| Achtung | `--z-warn` / `--z-warn-bg` | `#B8650F` / `#FBE6CC` | `#F0B465` / `#3A2A14` |
| Kritisch | `--z-critical` / `--z-critical-bg` | `#B83A2B` / `#F6DDD8` | `#E8705E` / `#3D1E19` |

**Honig nie als Textfarbe auf Weiß oder Wachs** – der Kontrast reicht nicht. Dafür gibt es `--z-accent-text`.

Die Varroa-Ampel nutzt Gut / Achtung / Kritisch. Ampelfarben immer zusammen mit Text oder Symbol zeigen, nie allein über die Farbe.

### Königinnen-Farbcode (international)

| Jahrgang endet auf | Farbe | Hex |
|---|---|---|
| 1 oder 6 | Weiß | `#F4F1EA` |
| 2 oder 7 | Gelb | `#F2C230` |
| 3 oder 8 | Rot | `#D23C32` |
| 4 oder 9 | Grün | `#3E9A4E` |
| 5 oder 0 | Blau | `#2F6FC4` |

Weiße Punkte brauchen eine feine Kontur (`--z-line`), sonst verschwinden sie auf hellem Grund.

## Schrift

- **Sora** (600/700): Überschriften, Volk-Namen, Zahlen in Karten, Schriftzug. Laufweite −3 %.
- **Inter** (400/500/600): Fließtext, Formulare, Buttons, Tabellen.
- Größen: 12 / 14 / 16 / 18 / 22 / 30 / 40 px. Fließtext 16 px, nie unter 12 px.

## Form

- Ecken: Buttons 14 px, Karten 18 px, Sheets 24 px, Badges rund.
- Touch-Ziele mindestens 44 px, Tasten der Schnell-Durchsicht 56 px.
- Abstände im 4er-Raster: 4, 8, 12, 16, 20, 24, 32.
- Keine Verläufe, keine farbigen Seitenränder an Karten, keine Emojis als Icons. Icons weiter Lucide.

---

## Anleitung für Claude Code

Kopiere den Ordner `zargo-brand/` ins Projekt-Root von WabenWerk und gib Claude Code diesen Auftrag:

> Benenne die App von **WabenWerk** in **Zargo** um und übernimm das Markenpaket aus `zargo-brand/`. Lies zuerst `zargo-brand/README.md` vollständig.
>
> 1. **Name:** Ersetze „WabenWerk“ überall durch „Zargo“: sichtbare Texte, `<title>`, `manifest` (`name`, `short_name`), Meta-Tags, Export-Dateinamen (CSV, PDF, `.ics`, Sicherung), Infoseite unter `info/` und README. Interne Schlüssel in localStorage/IndexedDB **nicht** umbenennen – oder eine Migration schreiben, damit vorhandene Daten der Nutzer erhalten bleiben. Melde mir, welche Schlüssel betroffen sind, bevor du sie änderst.
> 2. **Icons:** Kopiere `zargo-brand/icons/*` nach `icons/` (oder den bestehenden Icon-Ordner). Trage im Web-App-Manifest `icon-192.png`, `icon-512.png` (`purpose: "any"`) und `icon-maskable-192.png`, `icon-maskable-512.png` (`purpose: "maskable"`) ein. Setze `background_color: "#17130E"`. Im `<head>`: `favicon.svg` (type image/svg+xml), `favicon.ico` als Fallback, `apple-touch-icon.png`, und zwei `theme-color`-Metas: `#FBF6EC` für `(prefers-color-scheme: light)`, `#17130E` für `(prefers-color-scheme: dark)`.
> 3. **Logo:** Nutze in der Kopfzeile `zargo-logo-light.svg` bzw. `zargo-logo-dark.svg` je nach aktivem Modus (z. B. per `<picture>` mit `prefers-color-scheme` plus Umschaltung über `data-theme`), Höhe 32–36 px. In Druckansichten (Bestandsbuch, Honig-Etiketten) immer `logo/svg/zargo-logo-einfarbig-schwarz.svg`. Halte dich an die Mindestgrößen und die Schutzzone aus dem Abschnitt „Logo-System“. Das alte Logo entfernen.
> 4. **Schriften:** Kopiere `zargo-brand/fonts/` ins Projekt und binde `tokens/fonts.css` ein (Pfade prüfen). Keine Google-Fonts-URLs – die App muss offline funktionieren. Schriften in den Service-Worker-Cache aufnehmen.
> 5. **Farben:** Binde `tokens/tokens.css` vor dem bestehenden CSS ein. Ersetze fest eingetragene Farben im bestehenden CSS durch die Rollen-Variablen (`--z-bg`, `--z-surface`, `--z-text`, `--z-accent` …). Der bestehende Hell-/Dunkel-Schalter soll `data-theme="light"` bzw. `"dark"` auf `<html>` setzen; „System“ entfernt das Attribut. Varroa-Ampel → `--z-good` / `--z-warn` / `--z-critical`. Königinnen-Farbpunkte → `--z-queen-*`.
> 6. **Service Worker:** Neue Dateien (Icons, Logos, Schriften, tokens) in die Precache-Liste aufnehmen und die Cache-Version erhöhen, damit installierte Apps das Update bekommen.
> 7. **Prüfen:** Beide Modi durchklicken (Übersicht, Stockkarte, Durchsicht, Bestandsbuch-Druck, Etiketten). Kontrast von Text mindestens 4,5 : 1. Honig nie als Textfarbe auf hellem Grund. Druckansichten (Bestandsbuch, Honig-Etiketten) bleiben hell, auch im Dunkelmodus.
> 8. Credits in der README um „Schriften: Sora und Inter (SIL Open Font License)“ ergänzen.

Beispiel für den `<head>`:

```html
<link rel="icon" href="icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#FBF6EC" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#17130E" media="(prefers-color-scheme: dark)">
<link rel="stylesheet" href="zargo-brand/tokens/fonts.css">
<link rel="stylesheet" href="zargo-brand/tokens/tokens.css">
```

Beispiel für das Manifest:

```json
{
  "name": "Zargo – Stockkarte für Imker",
  "short_name": "Zargo",
  "background_color": "#17130E",
  "theme_color": "#17130E",
  "icons": [
    { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable" },
    { "src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

Logo im Header, passend zum Modus:

```html
<picture class="z-logo">
  <source srcset="zargo-brand/logo/zargo-logo-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="zargo-brand/logo/zargo-logo-light.svg" alt="Zargo" height="32">
</picture>
```

Bei manueller Umschaltung per `data-theme` reicht `<picture>` nicht – dann beide `<img>` einbinden und per CSS (`[data-theme="dark"] .logo-light { display: none }` usw.) umschalten.
