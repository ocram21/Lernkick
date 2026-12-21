# Tafelwerk: Bildzuordnung und Optimierung

Die Zuordnung wurde anhand der Überschriften und Bildinhalte der gelieferten Tafeln geprüft. Die ursprünglichen Dateien in `Tafeln/Geo` und `Tafeln/Sozialkunde` bleiben erhalten. Die App verwendet lokale Kopien.

| Fach | Themenbutton | JPEG-Datei |
| --- | --- | --- |
| Geografie | Der Wasserkreislauf | `src/assets/tafeln/geografie/1797839088341.jpg` |
| Geografie | Gradnetz der Erde | `src/assets/tafeln/geografie/1797839102708.jpg` |
| Geografie | Klima und Wetter | `src/assets/tafeln/geografie/1797839109964.jpg` |
| Geografie | Wirtschaftssektoren | `src/assets/tafeln/geografie/1797839119212.jpg` |
| Geografie | Europäische Union | `src/assets/tafeln/geografie/1797839128329.jpg` |
| Geografie | Bundesländer und Hauptstädte | `src/assets/tafeln/geografie/1797839137467.jpg` |
| Geografie | Deutschlands Landschaften | `src/assets/tafeln/geografie/1797839148478.jpg` |
| Geografie | Eine Karte lesen | `src/assets/tafeln/geografie/1797839157765.jpg` |
| Geografie | Klima- und Vegetationszonen | `src/assets/tafeln/geografie/1797839166407.jpg` |
| Geografie | Klimadiagramm lesen | `src/assets/tafeln/geografie/1797839183372.jpg` |
| Geografie | Amerika im Überblick | `src/assets/tafeln/geografie/1797839193919.jpg` |
| Geografie | USA: Wirtschaftsräume | `src/assets/tafeln/geografie/1797839212553.jpg` |
| Geografie | Regionen vergleichen | `src/assets/tafeln/geografie/1797839228283.jpg` |
| Geografie | Plattentektonik | `src/assets/tafeln/geografie/1797839238618.jpg` |
| Sozialkunde | Landtag und Regierung | `src/assets/tafeln/sozialkunde/1797841371142.jpg` |
| Sozialkunde | So entsteht der Bundestag | `src/assets/tafeln/sozialkunde/1797841378260.jpg` |
| Sozialkunde | Gewaltenteilung | `src/assets/tafeln/sozialkunde/1797841384286.jpg` |
| Sozialkunde | Demokratische Wahl | `src/assets/tafeln/sozialkunde/1797841390500.jpg` |
| Sozialkunde | Sozialversicherung | `src/assets/tafeln/sozialkunde/1797841396072.jpg` |
| Sozialkunde | Grundrechte | `src/assets/tafeln/sozialkunde/1797841401193.jpg` |
| Sozialkunde | Bund, Länder und Gemeinden | `src/assets/tafeln/sozialkunde/1797841407925.jpg` |
| Sozialkunde | Wie ein Bundesgesetz entsteht | `src/assets/tafeln/sozialkunde/1797841411926.jpg` |
| Sozialkunde | Regierung und Opposition | `src/assets/tafeln/sozialkunde/1797841420186.jpg` |
| Sozialkunde | Nachrichten prüfen | `src/assets/tafeln/sozialkunde/1797841429110.jpg` |
| Sozialkunde | Konflikte und Kompromisse | `src/assets/tafeln/sozialkunde/1797841437458.jpg` |
| Sozialkunde | Sozialstaat im Alltag | `src/assets/tafeln/sozialkunde/1797841446092.jpg` |
| Sozialkunde | Zusammenleben und Freizeit | `src/assets/tafeln/sozialkunde/1797841453974.jpg` |
| Sozialkunde | Sucht und Hilfe | `src/assets/tafeln/sozialkunde/1797841470011.jpg` |

Alle 28 vorhandenen Themen in Geografie und Sozialkunde sind zugeordnet. Die Bildtitel unterscheiden sich bei „Grundrechte“ und „Sozialstaat im Alltag“ geringfügig vom Themenbutton, beschreiben aber dasselbe Thema.

## Bildgrößen und Qualität

- Geografie: 14 Originale, 5.475.751 Bytes; App-Kopien nach verlustfreier JPEG-Optimierung: 5.475.599 Bytes (152 Bytes bzw. rund 0,003 % weniger). Die Auflösung, Orientierung und Farbprofile blieben erhalten; die dekodierten Pixel aller 14 Bilder sind bytegleich.
- Biologie: 3 vorhandene JPEG-Quelldateien, 1.468.126 Bytes. Die verlustfreie Probe ergab 1.358.594 Bytes (7,46 % weniger). Die drei Quelldateien werden nicht als Tafelbilder ausgeliefert; sie wurden deshalb nicht verändert.
- Sozialkunde: 14 Originale, 5.538.046 Bytes; eine verlustfreie Probe ergab 5.537.825 Bytes (221 Bytes bzw. rund 0,004 % weniger), bei identischen Pixeln. Wegen der kaum messbaren Einsparung wurden die Originale unverändert in die App übernommen.
- Kein Bild wurde verlustbehaftet neu komprimiert oder verkleinert. Die JPEG-Originale bleiben als unveränderte Quelldateien erhalten.

## Schiefergestaltung

- Schrift: Caveat, lokal als WOFF2 eingebunden. Lizenz: SIL Open Font License 1.1; siehe `src/assets/fonts/Caveat-OFL.txt`.
- Oberfläche: dunkle, zurückhaltende Schieferstruktur durch lokale CSS-Verläufe; bestehende Formeln, SVG-Zeichnungen und Inhalte bleiben dynamisch.

## Hinweise zu gelieferten Bildinhalten

- Die Tafel „Demokratische Wahl“ formuliert „alle ab 18 dürfen wählen“ pauschal. Welche Personen wahlberechtigt sind, hängt von der jeweiligen Wahl ab; die Bildbeschriftung sollte fachlich geprüft werden.
- Einzelne Bildtafeln enthalten englische oder fehlerhaft geschriebene Kleinstbeschriftungen. Sie wurden als gelieferte Originale übernommen und nicht inhaltlich verändert.
