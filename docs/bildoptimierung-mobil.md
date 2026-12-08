# SafeClick – Bildoptimierung für Mobilgeräte

Stand 8. Dezember 2026 · Basis `katismie/SafeClick.de@3c0ed84` mit der lokal vorbereiteten Desktop-Optimierung

Bis einschließlich 760 CSS-Pixel liefert die Seite Einstieg und vier Galeriemotive als AVIF oder WebP mit 800 oder 1.400 Pixeln Breite aus. Die 1.400-Pixel-Dateien werden mit Desktop geteilt. Die Browserauswahl berücksichtigt Bildschirmbreite und -höhe sowie Pixeldichte. Die Höhe ist besonders im Hochformat relevant, da das Motiv die Bildfläche komplett füllt und die Galerie bis auf Vollbild anwächst. Die PNG-Originale bleiben als Fallback erhalten.

Bei 390 × 844 CSS-Pixeln und DPR 3 wählte Chromium AVIF-Dateien mit insgesamt **667,65 kB (−94,9 %)** für alle fünf Motive. Der Einstieg behält `fetchpriority="high"`. Die Galerie verwendet Lazy Loading. Bei ca. 750 CSS-Pixeln Abstand zum sichtbaren Bereich werden auch ihre seitlich verdeckten Motive vorbereitet. Einzelne Motive können nach der Ladeheuristik des Browsers bereits früher angefordert werden.

## Gemessene Dateigrößen

Alle Zahlen in kB (1 kB = 1.000 Byte). Der Einstieg bleibt unter 120 kB. Jedes weitere Motiv bleibt unter 150 kB.

| Motiv | Originalmaß | PNG | AVIF 800 | AVIF 1.400 | WebP 800 | WebP 1.400 |
|---|---:|---:|---:|---:|---:|---:|
| Einstieg | 1672 × 941 | 3.266,53 | 80,58 | 117,22 | 81,19 | 118,19 |
| Freunde | 1447 × 1087 | 3.058,07 | 101,69 | 143,95 | 104,76 | 145,02 |
| Wanderrucksack | 1672 × 941 | 1.753,24 | 61,71 | 129,56 | 45,57 | 91,57 |
| Gürtel | 1448 × 1086 | 3.115,56 | 101,80 | 139,07 | 104,72 | 147,34 |
| Schlüsselring | 1672 × 941 | 1.952,56 | 80,72 | 137,85 | 63,29 | 118,43 |
| **Gesamt** | | **13.145,96** | **426,50** | **667,65** | **399,54** | **620,56** |
| **Ersparnis je Format und Breite** | | | **96,8 %** | **94,9 %** | **97,0 %** | **95,3 %** |

## Motive und Alt-Texte

Die Dateien liegen in `assets/images/`. Für die Namensmuster steht `{Format}` für `avif` oder `webp`.

| Name bei 800 px | Alt-Text |
|---|---|
| `safeclick-mobile-opening-800.{Format}` | Frau mit SafeClick an einer Halskette am Flussufer |
| `safeclick-mobile-friends-800.{Format}` | Vier Freunde unterwegs, mit SafeClick an einer Halskette |
| `safeclick-mobile-backpack-800.{Format}` | SafeClick an einem Wanderrucksack in den Bergen |
| `safeclick-mobile-belt-800.{Format}` | Blauer SafeClick am Gürtel einer Frau |
| `safeclick-mobile-keys-800.{Format}` | Dunkler SafeClick am Schlüsselring |
## Prüfung

- Lokal in Chromium mit Touch- und Mobile-Emulation geprüft. Bei 320 × 568, 390 × 844, 430 × 932, 740 × 360 und 760 × 800 blieben Bildboxen, Ausschnittpositionen und Vollbildgröße identisch. Bei 761 × 800 und 1.440 × 900 bestätigte der Vergleich die bisherigen Desktop-Quellen und die bisherige Geometrie.
- Das Querformat 740 × 360 bei DPR 1 lud die 800-Pixel-Varianten. Bei 390 × 844 und DPR 3 wurden AVIF, WebP und PNG durch gezieltes Entfernen der jeweils bevorzugten Quellen geprüft. Alle fünf Bilder lieferten in den drei Fällen HTTP 200 und ließen sich dekodieren.
- Bei 320 × 568, 390 × 844, 430 × 932 wurden zu Beginn nur das Einstiegsfoto und die kleine 3D-Textur angefordert. Die Galerie lud beim Annähern. In der zusätzlichen Messung bei 740 × 360 und DPR 1 forderte Chromium zwei Galeriemotive bereits beim Start an.
- Der Sichtvergleich der Hochformat-Ausschnitte zeigte dieselbe Komposition und dieselben Produktkonturen. Feine Texturen sind bei starker Vergrößerung etwas weicher. Die fünf Vorlagen sind deckend. Die dekodierten Alpha-Werte entsprechen den skalierten Vorlagen pixelgenau. Eingebettete ICC-Profile wurden übernommen.
- Die vier Farbschalter wurden im Browser bedient und ihr Auswahlzustand bestätigt. Die bestehende WebAssembly-Meldung zur Content Security Policy trat lokal vor und nach der Anpassung auf.
- Instagram auf einem echten Mobilgerät sowie reale Ladezeiten unter Mobilfunkbedingungen wurden nicht gemessen.

## Übergabe

Das ZIP enthält die Website-Dateien, die benötigten Desktop- und Mobile-Exporte und diesen Bericht unter `docs/`. Es kann auf die oben genannte Basis angewendet werden. Die fünf Original-PNGs liegen bereits im Repository. Der Stand wurde lokal vorbereitet.
