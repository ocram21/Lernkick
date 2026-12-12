# Gold Runner – Prüfbericht

> Archiv: Gold Runner wurde vorläufig aus LernKick entfernt. Die frühere Implementierung und ihre Tests stehen im Git-Commit `752f514`. Dieser Bericht beschreibt den damaligen Stand.

Stand: 12.12.2026. Referenz: [KDE KGoldrunner, Commit 834ff9af](https://github.com/KDE/kgoldrunner/tree/834ff9af7e4a6577f8c76f2903ea4fb3a3448125), [Handbuch](https://docs.kde.org/stable_kf6/en/kgoldrunner/kgoldrunner/how-to-play.html). Die 100 Originaldaten bleiben unverändert. IDs sind die ursprünglichen LernKick-IDs; das ausgesetzte Level 3 wird im Spiel übersprungen.

## Korrekturen und Grenzen

- Eine künstliche 200-ms-Grabpause entfällt; aufeinanderfolgende Eingaben werden gespeichert und nacheinander verarbeitet. Beim horizontalen Laufen wird die beabsichtigte Grabstelle vom nächsten Feld berechnet und die Standbedingung berücksichtigt. Beides ist durch gezielte Tests abgesichert.
- Die Simulation verwendet weiterhin feste Schritte von 20 ms; verstrichene Zeit wird nicht mehr bei langsamer Bildausgabe auf 100 ms gekürzt.
- Das Replay-Werkzeug übersetzt Mausziele nur näherungsweise in Feldbewegungen. Es lehnt abweichende Grundrisse und Gegner-Aufnahmen ab; Zeitänderungen, Zufallsfolgen und Teilfeldbewegung sind nicht vollständig emuliert. Ein fehlgeschlagenes Replay beweist nicht, dass ein Level unlösbar ist. Ein Replay-Erfolg ist nur für die hier getestete abgeleitete Eingabefolge ein Lösungsnachweis, kein Beweis vollständiger Originaltreue.
- Vollständig gelöst: **2 von 100** (ursprüngliche IDs 1 und 4). ID 1 mit eigenem Eingabeablauf, ID 4 mit einer aus dem KDE-Originalreplay abgeleiteten Folge. **98 von 100 nicht verifiziert**; ID 3 bleibt ausgesetzt. Die Datenidentität aller 100 Level, Regeln und Dig-while-falling-Einstellungen werden separat in den Unit-Tests mit Originaldateien verglichen.
- Nicht vollständig portiert oder nachgewiesen: Steuerung auf Teilfeldern, exakte Verfolgung, Gegner-Kollisionen und -Zufallsfolgen, Replay-Timing, alle Lösungswege sowie die Wiedereinsetzung von Level 3. Die derzeitige Engine darf nicht als vollständig originalgetreu oder für alle Level als lösbar bezeichnet werden.

## Einzelergebnisse

| Ursprüngliche ID | Sammlung | Originallevel | Regeln | Graben beim Fallen | Nachweis |
|---:|---|---:|---|---|---|
| 1 | Tutorial | 1 | Traditional | nein | Bestanden: eigener vollständiger Eingabeablauf |
| 2 | Tutorial | 2 | Traditional | nein | Nicht verifiziert: Replay ohne Abschluss |
| 3 (ausgesetzt) | Tutorial | 5 | Traditional | nein | Nicht verifiziert: Replay ohne Abschluss |
| 4 | Tutorial | 3 | Traditional | nein | Bestanden: abgeleitetes Originalreplay |
| 5 | Tutorial | 4 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 6 | Tutorial | 6 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 7 | Tutorial | 7 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 8 | Beginner's Luck | 4 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 9 | Initiation | 3 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 10 | Advanced Tutorial | 1 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 11 | Beginner's Luck | 1 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 12 | Beginner's Luck | 3 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 13 | Beginner's Luck | 6 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 14 | Beginner's Luck | 8 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 15 | Beginner's Luck | 9 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 16 | Beginner's Luck | 10 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 17 | Beginner's Luck | 11 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 18 | Beginner's Luck | 12 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 19 | Initiation | 4 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 20 | Initiation | 6 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 21 | Initiation | 7 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 22 | Initiation | 8 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 23 | Advanced Tutorial | 2 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 24 | Advanced Tutorial | 3 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 25 | Advanced Tutorial | 4 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 26 | Beginner's Luck | 14 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 27 | Beginner's Luck | 18 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 28 | Beginner's Luck | 22 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 29 | Beginner's Luck | 26 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 30 | Beginner's Luck | 30 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 31 | Initiation | 13 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 32 | Initiation | 16 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 33 | Initiation | 20 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 34 | Initiation | 24 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 35 | Initiation | 28 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 36 | KGoldrunner | 1 | KGoldrunner | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 37 | KGoldrunner | 2 | KGoldrunner | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 38 | KGoldrunner | 3 | KGoldrunner | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 39 | KGoldrunner | 4 | KGoldrunner | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 40 | KGoldrunner | 5 | KGoldrunner | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 41 | Advanced Tutorial | 5 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 42 | Dig While Falling | 1 | Traditional | ja | Nicht verifiziert: Replay mit anderem Original-Layout |
| 43 | Dig While Falling | 2 | Traditional | ja | Nicht verifiziert: Replay mit anderem Original-Layout |
| 44 | Count | 1 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 45 | Count | 2 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 46 | Beginner's Luck | 35 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 47 | Beginner's Luck | 40 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 48 | Beginner's Luck | 45 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 49 | Beginner's Luck | 50 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 50 | Initiation | 35 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 51 | Initiation | 42 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 52 | Initiation | 50 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 53 | Initiation | 60 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 54 | KGoldrunner | 6 | KGoldrunner | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 55 | KGoldrunner | 7 | KGoldrunner | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 56 | KGoldrunner | 8 | KGoldrunner | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 57 | Dig While Falling | 3 | Traditional | ja | Nicht verifiziert: Replay mit anderem Original-Layout |
| 58 | Dig While Falling | 5 | Traditional | ja | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 59 | Dig While Falling | 8 | Traditional | ja | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 60 | Challenge | 1 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 61 | Challenge | 5 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 62 | Curse of the Mummy | 1 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 63 | Curse of the Mummy | 3 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 64 | Mazes | 1 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 65 | Mazes | 2 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 66 | Beginner's Luck | 55 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 67 | Beginner's Luck | 60 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 68 | Beginner's Luck | 65 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 69 | Beginner's Luck | 70 | Traditional | nein | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 70 | Initiation | 70 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 71 | Initiation | 80 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 72 | Initiation | 90 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 73 | Challenge | 6 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 74 | Challenge | 9 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 75 | Challenge | 12 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 76 | Count | 4 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 77 | Count | 6 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 78 | Demolition | 2 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 79 | Demolition | 3 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 80 | Gold Rush | 1 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 81 | Gold Rush | 10 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 82 | Vengeance of Peter W | 2 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 83 | Vengeance of Peter W | 3 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 84 | Jail Break | 2 | KGoldrunner | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 85 | State Of Terror | 2 | KGoldrunner | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 86 | Initiation | 97 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 87 | Initiation | 100 | Traditional | nein | Nicht verifiziert: Replay mit anderem Original-Layout |
| 88 | Vengeance of Peter W | 1 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 89 | Vengeance of Peter W | 7 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 90 | Vengeance of Peter W | 9 | Traditional | nein | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 91 | Curse of the Mummy | 6 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 92 | Curse of the Mummy | 8 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 93 | Mazes | 8 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 94 | Demolition | 7 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 95 | Gold Rush | 11 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 96 | Gold Rush II | 3 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 97 | Gold Rush II | 7 | Traditional | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 98 | Gold Of The Living Dead | 3 | Traditional | ja | Nicht verifiziert: Gegner-Replay noch nicht unterstützt |
| 99 | Jail Break | 3 | KGoldrunner | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |
| 100 | State Of Terror | 3 | KGoldrunner | ja | Nicht verifiziert: keine Originalaufnahme vorhanden |

Den Bericht aktualisieren: `node scripts/report-gold-runner-audit.mjs`. Die Replays stammen aus KDE commit 834ff9af; Einzelheiten zu Urhebern und GPL stehen in `public/games/gold-runner/sources.html` und `public/games/gold-runner/LICENSE.txt`.
