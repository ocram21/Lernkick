# Lernkasten und Sokoban · 29.11.2026

- Der Startbutton im Lernkasten ist etwa ein Drittel flacher; Mathematik, Sozialkunde und Geografie passen auf 320 × 568, 375 × 667 und 390 × 844 ohne Scrollen der Themenauswahl.
- „Nicht gewusst“ links in Rot und „Gewusst“ rechts in Grün. Beide Buttons bleiben auch bei langen Karten erreichbar; der Karteninhalt darf separat scrollen. Bestehende Wiederholungsfristen und Lernstände bleiben erhalten.
- Games bietet oben Zahlenpuzzle, Bildpuzzle, Codeknacker und Sokoban. Die Startkachel hat vier dauerhafte Siegzähler.
- Sokoban enthält die unveränderten ersten 30 Microban-Level von David W. Skinner (2000), entsprechend der vom Nutzer bestätigten Sammlung aus Brafo „Sokoban Klassisch“. Datenquelle ist die vorhandene Datei `Brafo Zusammen/Games/Sokoban_Klassisch.html`. Der Spielcode ist für LernKick eigenständig implementiert; keine Übernahme von Programmcode oder Grafiken fremder GitHub-Projekte.
- Quellenangabe im Spiel unter „Quelle und Urheber“. Als zusätzlicher öffentlich zugänglicher Autorenbeleg dient [Microban-Credit im GitHub-Projekt von Reuben Thomas](https://github.com/rrthomas/sokoban#credits). Dieser Link bezeichnet den Levelautoren, nicht die Herkunft des neuen LernKick-Spielcodes.
- Große Richtungstasten, Wischen, Pfeiltasten/WASD, Rückgängig, bestätigter Neustart, direkte Levelwahl und gespeicherter Spielstand. Unterbrochene Wischgesten werden verworfen.
- Jedes der 30 gelösten Level bringt einmal 100 Punkte. Wiederholen, Rückgängig oder Neuladen vergibt diese Punkte nicht erneut. Der neue optionale Spielstand bleibt im bisherigen Datenformat 7; alte Sicherungen bleiben lesbar.
- Offlinepaket enthält alle Level und die gesamte Spielimplementierung. Keine externen Laufzeitdateien oder neuen Abhängigkeiten.

Prüfung: Produktionsbuild und 307 Unit-Tests bestanden. 35 relevante Browserfälle zu Games, Lernkasten, gespeicherten Runden, Sicherungen und Updates geprüft; die letzte Platzkorrektur wurde gezielt mit den sechs neuen Lernkasten-/Sokoban-Fällen wiederholt. Die Touchprüfung verwendet tatsächlich synthetisierte Touchereignisse in Chromium, kein physisches Handy. Standard- und Pink-Ansichten sowie 320 × 568, 375 × 667, 390 × 844 und Querformat sind berücksichtigt. Die Quellenanzeige bleibt offline lesbar; nur der externe GitHub-Link benötigt Internet.

## Anpassung vom 30.11.2026

Die Quellenangabe ist auf den gewünschten kurzen Text reduziert. Die freie Levelwahl ist ersetzt durch eine feste Reihenfolge: kein Zurück-/Vorblättern, „Nächstes Level“ ausschließlich nach einem Sieg und kein Sprung von Level 30 zurück zu Level 1. Alte Erfolge bleiben bestehen. Ein früher frei ausgewählter späterer Spielstand wird separat erhalten und bei Erreichen dieses Levels wieder aufgenommen; gestartet wird bei der ersten noch offenen Stufe. Rückgängig und Neustart betreffen weiterhin ausschließlich das aktuelle Level.

Validierung: Produktionsbuild, 18 gezielte Unit-Tests sowie sieben Browserprüfungen einschließlich Speicherung, Offline-Start, Touchsteuerung und Übernahme alter Spielstände.
