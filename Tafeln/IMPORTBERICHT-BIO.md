# Importbericht: Interaktive Biologietafeln

Die drei Dateien aus `Tafeln/Bio/` wurden anhand ihrer Bildinhalte und Beschriftungen zugeordnet. Die Quelldateien bleiben unverändert und werden nicht in die App übernommen. Der wiederholbare Bestandslauf `node scripts/tafeln/import.mjs` erfasst Bilddateien in Fachunterordnern und vermerkt Pfad und SHA-256 im [Importmanifest](../src/content/tafeln/import-manifest.json). Unveränderte Einträge werden beibehalten; neue und geänderte Quellen erhalten den Status `review`. Für neue Quellen sind die fachliche Zuordnung, Bildgenerierung und Überprüfung weiterhin manuelle Arbeitsschritte. Tafeln mit einem anderen Status als `imported` werden nicht als interaktive Übung freigeschaltet.

| Tafel | Begriffe | Bild | Dateigröße |
| --- | ---: | --- | ---: |
| Das Auge im Querschnitt | 13 | `auge.webp`, 800 × 800 | 42,44 kB |
| Das Ohr im Querschnitt | 12 | `ohr.webp`, 800 × 800 | 45,51 kB |
| Die Verdauungsorgane | 11 | `verdauung.webp`, 800 × 800 | 27,43 kB |

Gefunden: **3**. Importiert: **3**. Beim erneuten Bestandslauf unverändert übernommen: **3**. Zur Prüfung markiert: **0**. Gesamte Größe der drei neuen Bilddateien: **115,38 kB** (dezimal).

Die Illustrationen wurden mit dem integrierten OpenAI-Bildgenerierungswerkzeug erzeugt und mit `sharp` in WebP umgewandelt. Die erste Verdauungsgrafik zeigte die Verbindungen und den Wurmfortsatz nicht ausreichend; die verwendete Fassung wurde entsprechend überarbeitet. Die Anordnung der Begriffe und Zielpunkte wurde anhand der Vorlagen und der unten genannten medizinischen Übersichten auf Plausibilität abgeglichen. Die schematischen Darstellungen sind vereinfacht; eine unabhängige fachärztliche Begutachtung wurde nicht durchgeführt.

Fachliche Abgleichquellen: [National Eye Institute: Aufbau des Auges](https://www.nei.nih.gov/eye-health-information/healthy-vision/nei-for-kids/about-eye), [NIDCD: Hören](https://www.nidcd.nih.gov/health/how-do-we-hear), [NIDDK: Verdauungssystem](https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works).

Die Bilddateien werden über Vite eingebunden und von der bestehenden PWA-Konfiguration in den Offline-Cache aufgenommen. Die wiederverwendbare Komponente trennt Bildkoordinaten, Begriffe und Bedienung; Fachkonfigurationen können für weitere Fächer ergänzt werden. Lern- und Übungszustände werden nicht als Lernfortschritt gespeichert.
