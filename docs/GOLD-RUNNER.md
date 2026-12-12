# Gold Runner: Umsetzung und Prüfstand

> Archiv: Gold Runner wurde vorläufig aus LernKick entfernt. Die frühere Implementierung und ihre Tests stehen im Git-Commit `752f514`. Dieser Bericht beschreibt den damaligen Stand.

Gold Runner ist ein Spiel in Games. Eigenständiges, unverkleinertes HTML/JS-Modul unter `public/games/gold-runner/`, ohne Laufzeit-Abhängigkeiten. React öffnet es als iframe und tauscht ausschließlich Spielstand und Zurück-Navigation aus. 99 Level werden nacheinander freigeschaltet. Das frühere dritte Level (Tutorial 5) wird übersprungen; die ursprünglichen IDs und bisherigen Abschlüsse bleiben für bestehende Spielstände erhalten. Kein zusätzliches Punktesystem, keine Leben und kein Zeitlimit. Gelöste Level und zuletzt gewähltes Level werden im vorhandenen Geräteprofil gespeichert; ein verlassener Versuch beginnt erneut. Bestehende Spielstände und Datenformat 7 bleiben erhalten.

## Originaldaten und Auswahl

Quelle: [KDE KGoldrunner](https://github.com/KDE/kgoldrunner), Commit `834ff9af7e4a6577f8c76f2903ea4fb3a3448125`. Alle 17 spielbaren offiziellen Sammlungen wurden ausgelesen; die Ende-Grafik ist keine Sammlung. `collections.json` dokumentiert Bestand, Regeln, Schwierigkeitsklasse und Auswahl. `levels.json` enthält pro Level ursprüngliche Sammlung/Nummer, Namen, unveränderte 28×20-Zeichen-Geometrie, SHA-256, Autorzuordnung, Lizenzangabe und die individuelle Dig-while-falling-Einstellung. Die Rohdateien werden mitgeliefert. Kein Generator, keine neuen Verbindungsstücke, keine beschnittenen oder umgebauten Originallevel.

Die Abschnitte umfassen 10/15/20/20/20/15 Level. Die ersten sieben führen Navigation, Seile, Graben, Gegner und falsche Ziegel ein. Danach folgen die abgestuften Einsteigersammlungen und Advanced Tutorial, später Dig While Falling, taktische Championship-Level und zuletzt komplexere Gegner-/Timing-Aufgaben. Traditional- und KGoldrunner-Blöcke führen die unterschiedlichen Regeln getrennt ein. Die originale Reihenfolge bleibt innerhalb der ausgewählten Teilfolgen weitgehend erhalten. Diese Einteilung ist eine begründete redaktionelle Einschätzung, kein empirisch bestätigter gleichmäßiger Schwierigkeitsverlauf.

Import reproduzieren (Python-Standardbibliothek, kein Spiel-Build notwendig):

```
python3 scripts/import-gold-runner.py /pfad/zur/kgoldrunner-quelle
python3 scripts/port-gold-runner-rules.py /pfad/zur/kgoldrunner-quelle
```

Das Importskript verwendet standardmäßig den oben dokumentierten Commit; eine andere Commit-ID kann explizit als zweites Argument übergeben werden. Die verwendete Quelle muss zu dieser ID gehören. Die Commit-ID wird mit den Daten gespeichert. Die Tests vergleichen alle übernommenen Layouts direkt mit den beigelegten Originaldateien.

## Mechanik

`rules.js` übersetzt die beiden originalen Verfolgungsstrategien mechanisch aus `kgrrulebook.cpp`, einschließlich ihrer Suchreihenfolge und Gleichstandsentscheidungen. Die Grid-Schnittstelle verwendet dafür dieselben 1-basierten Koordinaten wie KDE. Kein generischer kürzester-Pfad-Ersatz.

`engine.js` implementiert ein festes 20-ms-Raster mit interpolierter Figurenbewegung, Laufen/Klettern/Seile, Schwerkraft, falsche Ziegel, Graben, Schließzeiten, gefangene Gegner als Brücke, Goldaufnahme und -abgabe durch Gegner, Wiedererscheinen und versteckte Leitern. Traditional: abhängig von Gegnerzahl abgestufte Geschwindigkeit, Goldaufnahme immer, waagerechtes Betreten leerer Löcher, Wiedererscheinen oben. KGoldrunner: feste Geschwindigkeiten, gelegentliche Goldaufnahme, kein waagerechtes Betreten leerer Löcher, Wiedererscheinen am Start, wechselnde horizontale/vertikale Suche. Gold, das ein begrabener Gegner nicht ablegen kann, zählt wie upstream als verloren, damit der Ausgang nicht blockiert bleibt.

Die Browser-Engine ist eine neue Anpassung, kein bitgenauer Emulator: Eingabeentscheidungen erfolgen an Zellgrenzen; die originale Qt-Aufzeichnung ist deshalb kein direkt ausführbarer Lösungsnachweis. Hintergrund/Blur pausieren und lösen gedrückte Tasten. Entfernen des iframe beendet Simulation, Timer und Eingaben. Mobile Mehrfingereingaben und Pointer-Abbruch werden berücksichtigt. Offline werden sämtliche Moduldateien einschließlich Lizenz und Originalquellen vorgehalten.

## Lizenz

KDE bezeichnet das Programm im Handbuch als GPL; die verwendeten C++-Dateien nennen ausdrücklich `GPL-2.0-or-later`. Die Leveldateien nennen keine abweichende Einzellizenz. Wir liefern das gesamte abgeleitete Gold-Runner-Modul unter GPL-2.0-or-later mit vollständigem bearbeitbarem Quelltext, Lizenzkopie, ursprünglichen Autoren und Originaldateien aus. Es werden keine KDE-Grafiken, Sounds oder Dokumentationstexte übernommen. Quelle je Level: `sources.html` und `levels.json`. Wo upstream kein Einzelautor genannt wird, steht ausdrücklich nur die Zuordnung zur Sammlung.

Die Trennung erfolgt als eigenständig startbares Spiel mit schmalem Nachrichtenprotokoll; der GPL-Code wird nicht in den React-Bundle importiert. Das dokumentiert die gewählte Modul-/Aggregationsgrenze und ersetzt keine verbindliche juristische Einzelfallbewertung.

## Qualitätssicherung und offene Nachweise

Automatisiert geprüft werden Datenidentität sämtlicher 100 Level, Anzahl und erlaubte Zeichen, Spielfeldgrenzen, Originalregeln/Dig-Einstellungen, Goldzahl, notwendige geometrische Verbindung der Goldfelder bei optimistisch als durchlässig angenommenen grabbaren Ziegeln (kein Weg-/Zeitnachweis), freischaltbare Ausgänge, Regeln für Gegner, Graben/Schließen, Fallen/Seile/Leitern, Brücken über gefangene Gegner, Goldübergabe, Tod/Wiedererscheinen, Kollisionsschutz und Abschluss. Dazu Browserprüfungen für Touch, Tastatur, Pause, Freischaltung, Übergang zum nächsten Level, Profilpersistenz, Wechsel zu anderen Games und Offline-Start.

**Vollständig gelöst: ursprüngliche Level 1 und 4**, Level 1 auch durch echte Tastatureingaben im Browser, Level 4 mit einem aus der Originalaufnahme abgeleiteten Testablauf. **Die übrigen 98 Level sind nicht vollständig durchgespielt**. Der detaillierte [Prüfbericht](GOLD-RUNNER-PRUEFBERICHT.md) dokumentiert jeden Level und die Grenzen des Replay-Konverters. Strukturelle Prüfungen, zufällige Simulationsläufe und vorhandene KDE-Lösungen beweisen nicht die Lösbarkeit im Browser. Besonders Championship-Level mit Gegnerbrücken, Fallgraben und engem Timing müssen noch vollständig unter realen Spielbedingungen gelöst werden. Ein solcher Nachweis wird ausdrücklich nicht behauptet. Die Originalhinweise sind in den beigelegten Quelldateien verfügbar, ohne die Spieloberfläche mit langen Texten zu überladen.

## Ausgeführte Prüfungen am 11.12.2026

- Vollständige Unit-Suite: 331 Tests bestanden, davon 14 für Gold Runner.
- Browser: 31 Tests für Gold Runner, bestehende Games und Lernkasten bestanden; nach den letzten Darstellungsänderungen die vier Gold-Runner-Tests gezielt wiederholt.
- Sichtprüfung bei 320×568, 390×844 und 844×390. Spielfeldseitenverhältnis und Abstand zum Status werden zusätzlich gemessen; keine abgeschnittenen unteren Reihen.
- Browserdurchlauf von Originallevel 1 bis zum automatischen Start von Level 2, kein Punkteanstieg, Fortschritt nach Reload und Offline-Start erhalten. Echte Touch-Eingabe mit Pointer-Abbruch geprüft.
- TypeScript-/Produktionsbuild einschließlich Service-Worker-Precache bestanden. Domain und Pages-Basispfad unverändert (`lernkick.eu`, `/`).
