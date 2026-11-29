# PWA-Überarbeitung · 29.11.2026

Bezug: [Analyse mit 24 Punkten](PWA-ANALYSE-VERBESSERUNGEN-2026-11-28.md). Datenformat 7, Speicher-Epoche und Domain lernkick.eu bleiben erhalten.

| Punkte | Umsetzung / verbleibender Nachweis |
|---|---|
| D01 | Hilfestufe, Hilfezählung und Runde gemeinsam gespeichert; Reload-Regression. |
| D02 | Reset fängt Fehler ab und gibt den Dialog frei; simulierter Quota-Fehler erhält Originaldaten. |
| D03 | Einheitliche Byte-Grenze 50 MB; Unicode-Profil mit 2.000 Karten oberhalb von 5 MB erfolgreich validiert. Größere Rettungsdateien benötigen weiterhin gesonderte Bearbeitung; keine stillen Kürzungen. |
| D04 | Konkrete Speicherfehler sichtbar, Training pausiert, Export des ungesicherten Zustands und Neuladen angeboten; keine automatische Auflösung von Mehrfensterkonflikten durch Überschreiben. |
| D05 | Letzte Vorher-Sicherung exportierbar, höchstens drei Import-/Reset-Sicherungen; Export/Import-Roundtrip geprüft. |
| D06 | Bei Ladefehlern Original-/Vorher-Sicherung exportieren, erneut laden und gültiges Profil nach Bestätigung wiederherstellen. Original wird vorher gesichert. |
| D07 | Beim bewussten Sichern persistenten Speicher anfragen, sofern unterstützt; Ablehnung bleibt folgenlos. |
| P01 | App erst nach Zugang laden; Tafelwerk, Games, N-Back, Statistik, Tafeln und Deutschlandquiz getrennt. Einstieg ca. 233 kB statt 2.103 kB JavaScript; App-Chunk weiterhin ca. 1.680 kB. Vollständiger Offline-Precache bleibt ca. 6 MB. |
| P02 | Bereits kontrollierter Offline-Start wird nach Reload erkannt. |
| P03 | Installierter Zustand und laufende Releasekennung in Einstellungen. Geräteanweisungen bleiben als bekannte Android-/iPhone-Wege verfügbar. |
| P04 | Synthetisches Profil mit 2.000 Karten / 6.159.356 Bytes: Reload einschließlich Zugang 865 ms, Speichern einer Einstellung einschließlich Klick 52 ms auf dem lokalen Chromium-Host; keine Laufzeitfehler. Deshalb keine ungeprüfte Historienkürzung oder Änderung der Speicherintervalle. Messung auf schwachem Endgerät und Langzeithistorien bleiben offen. |
| U01 | Bei geringer Höhe lesbare Mindesthöhe und vertikales Scrollen; Regression bei 320 × 256. |
| U02 | Aufgabenfokus sowie Rückkehr aus Nachschlagen zum Auslöser. |
| U03 | Hauptansichten erhalten History-Eintrag; Zurück führt in Training. Bestehende Modul-History bleibt erhalten. |
| U04 | Hilfe, Themenrückweg und Schwierigkeitsschalter mit mindestens 44 Pixel Höhe; für echte Touchgeräte weiterhin praktisch prüfen. |
| U05 | Konkrete Bedeutung der Kachelzahlen in Trainingshilfe ergänzt. |
| U06 | Gespeicherte Runden vor dem Start angekündigt; Auswahl-Kompatibilität weiter durch vorhandene Logik gesichert. |
| U07 | Nicht gefüllte Tafelwerkfächer mit „Folgt“ und zugänglichem Hinweis gekennzeichnet. |
| L01 | Fachfreigabe kann nicht automatisiert ersetzt werden. Lehrkraft soll Zielabschluss, Themenabdeckung und acht Karten-Ähnlichkeitshinweise abnehmen. Keine neuen Inhaltsbehauptungen. |
| L02 | Routine-/Zeitmodell bleibt kompatibel. Beobachtung ruhiger Denk-/Lesephasen und Wirkung des Tagesabzugs mit Lernenden offen. |
| L03 | Unterrichtstest offen: erste Runde, Fehlerhilfe, Fortsetzen; erst daraus weitere Einführung ableiten. |
| Q01 | Bestehende kritische Playwright-Prüfungen vor Pages-Artefakt, Fehlerartefakte in CI. Manuelle Veröffentlichung bleibt Voraussetzung. |
| Q02 | Veraltete Fachbutton-Selektoren und Bruch-Lesehilfe der Tests korrigiert; neue Daten-, Fokus-, Reset-, Sicherungs- und Reflowregressionen. |
| Q03 | Aktueller Funktions-/Datenstand vor historischen README-Abschnitten. |

Die fachlichen und praktischen offenen Punkte sind keine erledigten Freigaben. Die technische Veröffentlichung ersetzt weder Unterrichtserprobung noch Prüfung auf einem echten iPhone/Android-Gerät.

## Validierung

- Produktionsbuild und 303 Unit-Tests in 37 Dateien bestanden.
- 43 unterschiedliche relevante Browserfälle geprüft: 42 im breiten Lauf bestanden; ein durch asynchrone Aufgabenwechsel veralteter Testhelfer wurde korrigiert. Anschließend acht gezielte Prüfungen einschließlich dieses Falls bestanden. Abgedeckt: alle fünf Fächer offline, Migration/Rollback, Mehrfenster, Punkte/Erfolge, echtes Update, Sicherung, Reset-Fehler, Hilfe, Fokus und kleine/querformatige Ansichten.
- Karten- und Komplexvalidierung bestanden. Keine Inhalts- oder Schema-Migration eingeführt.
- Zusätzliche Releaseprüfung: HTTP 200, korrekte Releasekennung, Offline-Start sowie offline nachgeladene Tafelwerk-/Games-Bereiche, keine JavaScript-Laufzeitfehler. Standard, Pink und Reflow visuell geprüft.
- Veröffentlichungsweg: bestehender manueller Pages-Workflow auf lernkick.eu; der tatsächliche Veröffentlichungsstatus wird separat anhand des Workflow-Ergebnisses und der Live-Prüfung gemeldet.
