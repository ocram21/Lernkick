# LernKick – PWA-Analyse und Verbesserungsvorschläge

**Datum:** 28.11.2026

**Untersuchter Stand:** `dd267ad` auf `main`, lokaler Produktionsbuild.

**Auftrag:** App analysieren und Verbesserungen dokumentieren. Die Vorschläge wurden nicht umgesetzt; App, Inhalte, Abhängigkeiten, Speicherformat und Hosting-Konfiguration bleiben unverändert.

## 1. Ergebnis und Prioritäten

LernKick hat eine solide Grundlage: eigenständige Taschenrechnergestaltung, kurze Lernrunden, einen umfangreichen Lernkasten und funktionierende Offline- und Updatewege. Die größten verbleibenden Verbesserungen betreffen **zuverlässiges Speichern und Wiederherstellen**, **Bedienung mit Vergrößerung und Tastatur** sowie **die Absicherung dieser Abläufe vor einer Veröffentlichung**. Ein vollständiger gestalterischer Neustart ist aus den Befunden nicht begründet.

Die Analyse ergibt **24 Verbesserungspunkte: fünf P1, 16 P2 und drei P3**. Nicht jeder Vorschlag beschreibt einen Fehler: Bestätigte Fehler, Codebefunde und noch zu erprobende Produktideen sind ausdrücklich gekennzeichnet.

| Zuerst | Verbesserung | Grund | Befund |
|---|---|---|---|
| 1 | Mathehilfe und Rundenstand gemeinsam speichern | Genutzte Hilfe geht im gespeicherten Rundenstand wieder verloren. | D01 |
| 2 | Reset nach Speicherfehler bedienbar halten | Bei fehlgeschlagener Vorher-Sicherung bleibt der Dialog gesperrt. | D02 |
| 3 | Eigene Exporte sicher wieder importieren können | Erlaubte Profile können größer als die eigene Importgrenze werden. | D03 |
| 4 | Speicherfehler und Mehrfensterkonflikte auflösen | Sichtbarer und tatsächlich gesicherter Stand können auseinanderlaufen. | D04 |
| 5 | Startseite bei Vergrößerung lesbar halten | Bei 320 × 256 CSS-Pixeln werden die Fach- und Spieltasten zu schmalen Streifen. | U01 |
| 6 | Interne Vorher-Sicherungen wiederherstellbar machen | Die App legt Backups an, bietet aber keinen Bedienweg zurück. | D05 |
| 7 | Bestehende kritische Browsertests als Freigabekriterium verwenden | CI prüft derzeit Unit-Tests und Build; ein älterer PWA-Test hat bereits veraltete Selektoren. | Q01, Q02 |
| 8 | Startpaket verkleinern, Offlineumfang erhalten | Ein einzelner JavaScript-Block enthält etwa 2,1 MB. | P01 |

**Prioritäten:** P1 = zuerst für einen verlässlichen Lernbetrieb beheben; P2 = danach gezielt verbessern; P3 = optionale Ergänzung oder Erprobung. Kein allgemeiner P0-Ausfall wurde nachgewiesen. D02 blockiert allerdings den konkreten Fehlerfall bis zum Neuladen.

**Aufwand:** klein = lokal begrenzte Änderung; mittel = mehrere zusammenhängende Zustände und Prüfungen; groß = fachliche oder praktische Erprobung. Das sind relative Einschätzungen, keine verbindlichen Zeitschätzungen.

## 2. Prüfumfang und Grenzen

Geprüft wurden Einstieg/PIN, Training, Mathehilfe und Rückmeldungen, Deutsch- und Biologie-Einstieg, Lernkasten einschließlich Kartenerstellung, Tafelwerk, Games-Auswahl, Einstellungen, Sicherung/Import/Reset, gespeicherte Runden, Service Worker, Updates und der Pages-Workflow. Die technische PWA-/Datenprüfung lief parallel zur Prüfung von Oberfläche und Lernabläufen, ohne Änderungen am Produkt.

Die Sichtprüfung erfolgte mit lokalem Chromium: 390 × 844 und 320 × 568 für die Startseite, ergänzend 1440 × 900, Pink sowie 320 × 256 als Reflow-Grenzfall. Mobile Größe und Touchfähigkeiten wurden emuliert; das ersetzt keinen Test auf einem echten Handy. Ein zusätzlicher Versuch mit verdoppelter CSS-Grundschrift ist kein vollständiger Browser-Zoomtest.

Nicht durchgeführt wurden eine Live-Abnahme von lernkick.eu, Installation auf einem echten iPhone/Android-Gerät, eine vollständige Screenreaderprüfung, ein Unterrichtsversuch, ein belastbarer Leistungstest auf älteren Geräten oder eine fachliche Einzelabnahme sämtlicher Inhalte. Es wurden ausschließlich isolierte Testprofile verwendet. Die historische Genehmigung des Speicher-Neustarts vom 28.10.2026 wurde berücksichtigt; dieser wird nicht als neu entdeckter Datenverlustfehler gewertet.

### Tatsächlich ausgeführte Prüfungen

| Prüfung | Ergebnis und Aussagegrenze |
|---|---|
| `npm run build` | Erfolgreich, einschließlich Service Worker. Warnung wegen großem JavaScript-Chunk. |
| Gezielte Unit-Tests | 73 Tests in sechs Dateien bestanden: Updates, Engine, tägliche Routine, Journey, Activities und Study. |
| Fünf vorhandene Browsertests | Bestanden: stehenbleibende Fehlerrückmeldung mit Nachschlagen, Tafelwerk-Rückweg, zwei emulierte PWA-Offline-Starts und echtes Update mit Datenerhalt. Die beiden PWA-Varianten liefen in Chromium, auch die Variante mit emulierter iOS-Erkennung. |
| Ein älterer PWA-Test | Fehlgeschlagen: `tests/pwa.spec.ts:10` sucht weiterhin nach „Mathematik, Level …“. Der aktuelle Button nennt abgeschlossene Runden. Der Test erreicht dadurch seine Offline-Prüfung nicht. Dies ist ein Testfehler, kein Beleg für einen kaputten Offlinebetrieb. |
| `npm run validate:cards` | 1.216 Karten in 25 Themenbereichen strukturell gültig; keine exakten Dubletten. Acht Ähnlichkeitshinweise bleiben redaktionell zu beurteilen. |
| `npm run validate:complexes` | 14 Komplexe mit 700 Fragen strukturell gültig. Fachpädagogische Freigabe bleibt separat. |
| Gezielte Laufzeitprüfungen | Verlust der gespeicherten Hilfestufe, gesperrter Reset nach simuliertem Speicherfehler, unzutreffende Offline-Erstladeanweisung nach Reload, Fokusverlust und Verhalten der Browser-Zurücktaste nachvollzogen. |
| Impeccable-Quellscan | 379 Meldungen: 378 Hinweise zu Größen/Farben/Radien und eine Mustermeldung. Keine automatische Umdeutung in 379 Produktfehler. Die Unterstreichungs-Meldung in `src/design/tafelwerk.css:75` rechtfertigt für sich keine Änderung. |

### Technische Orientierung der Oberfläche

Bewertung auf einer Skala von 0 bis 4, anhand der Stichprobe; keine WCAG-Zertifizierung und kein Messwert für Lernwirksamkeit.

| Dimension | Punkte | Wesentlicher Befund |
|---|---:|---|
| Barrierearme Bedienung | 2/4 | Gute Beschriftungen und Dialoge, aber Fokusverluste und problematische Vergrößerung. |
| Performance | 2/4 | Lokale Assets und erfolgreicher Build; großer gemeinsamer Start-Chunk, Langzeitprofil noch nicht vermessen. |
| Themes und Farbrollen | 3/4 | Zentrale Palette und funktionierendes Pink; keine vollständige Kontrastprüfung aller Zustände. |
| Responsive Verhalten | 3/4 | Normale Handygrößen passen; bei sehr geringer Höhe werden die Tasten unlesbar. |
| Gestalterische Umsetzung | 3/4 | Wiedererkennbare, zum Produkt passende Oberfläche; kleine Zähler und einige Zustandswechsel bleiben schwer verständlich. |
| **Gesamt** | **13/20** | **Tragfähige Grundlage mit konkretem Verbesserungsbedarf.** |

## 3. Daten, Sicherungen und Zuverlässigkeit

### D01 · P1 · Genutzte Mathehilfe dauerhaft im Rundenstand speichern

**Bestätigter Fehler.** `src/App.tsx:238–244`: `setRound()` speichert die neue Hilfestufe. Anschließend schreibt derselbe Handler die Hilfezählung aus dem älteren `data`-Stand und überschreibt dabei die gerade geänderte Runde.

**Reproduktion:** Mathe starten → „Hilfe“ öffnen. Die Hilfe ist sichtbar, gespeichert stehen aber `helpLevel: 0` und `panel: null`, während `helpRequests` bereits 1 ist. Nach Reload und Wiederaufnahme bleibt dieselbe Aufgabe erhalten, die Hilfe ist verschwunden und ihre Stufe wieder 0. Damit kann die spätere Bewertung die vorherige Hilfenutzung übersehen. Selbstständige Nachweise berücksichtigen die Hilfestufe ausdrücklich (`src/learning/progressRules.ts:10`). Auch „Regel ansehen“ nutzt den betroffenen Hilfeweg.

**Verbesserung:** Runde und Hilfezählung in einer gemeinsamen Änderung aus dem neuesten Stand ableiten. Keine zweite Speicherung mit einem älteren Gesamtprofil.

**Abnahme:** Hinweis → Beispiel → Reload → Wiederaufnahme erhält Aufgabe und höchste Hilfestufe; geholfene Antworten gelten weiterhin als geholfen. Auch „Regel ansehen“ prüfen. **Aufwand: klein bis mittel.**

### D02 · P1 · Reset-Dialog nach fehlgeschlagener Sicherung wieder freigeben

**Bestätigter Fehler unter Fehler-Injektion.** `src/components/ResetProgressDialog.tsx:2` setzt `busy`, fängt einen geworfenen Fehler aus `onReset()` aber nicht ab. Die Vorher-Sicherung kann in `src/App.tsx:295` bzw. `src/lib/storage.ts:63–64` scheitern.

In einem isolierten Profil wurde ein `QuotaExceededError` für eine Schreibtransaktion simuliert. Danach blieben „Abbrechen“ und „Lernfortschritt löschen“ deaktiviert; Escape schloss den Dialog ebenfalls nicht. Es wurde kein tatsächlicher voller Gerätespeicher erzeugt.

**Verbesserung:** Fehler abfangen, Bearbeitungszustand zuverlässig zurücksetzen und verständlich melden, dass der Reset nicht durchgeführt wurde. Die Vorher-Sicherung muss weiterhin vor dem Reset erfolgreich sein.

**Abnahme:** Quota-/Transaktionsfehler lässt Originaldaten unangetastet; Abbrechen und erneuter Versuch funktionieren. **Aufwand: klein.**

### D03 · P1 · Export und Import auf dieselbe Größenregel bringen

**Codebefund mit berechnetem Grenzfall.** Der Export in `src/App.tsx:248` hat keine Größenbegrenzung; der Import prüft maximal 5.000.000 Dateibytes (`:249`). Zusätzlich prüft `readBackup()` die Zeichenlänge (`src/lib/storage.ts:65`). Das sind bei Unicode unterschiedliche Größen.

Das Schema erlaubt 2.075 eigene/übernommene Karten mit bis zu 500 Zeichen Frage und 1.000 Zeichen Antwort (`src/lib/schema.ts:27–31`). Bereits ein konstruiertes Profil mit 2.000 Karten innerhalb dieser Textgrenzen und vielen „ä“ ergibt rund 6,25 MB UTF-8. Ein solcher Export wird vom eigenen Dateiimport abgelehnt. Ein vollständiger Browser-Roundtrip dieses großen Profils wurde nicht durchgeführt.

**Verbesserung:** Eine gemeinsame, in Bytes definierte Grenze mit dem zulässigen Profilumfang abstimmen. Jede erfolgreich erzeugte Sicherung muss wieder einlesbar sein. Keine stillschweigende Kürzung von Karten oder Lernhistorien.

**Abnahme:** Export/Import-Roundtrip mit vielen Karten, Unicode und langem Verlauf; Grenzfälle knapp unter und über der festgelegten Größe. **Aufwand: mittel.**

### D04 · P1 · Ungesicherten Fortschritt und Mehrfensterkonflikte auflösbar machen

**Codebefund, bestehender Konfliktschutz vorhanden.** `src/lib/storage.ts:52–55` verhindert korrekt das Überschreiben eines zwischenzeitlich geänderten Profils. `src/App.tsx:132` ersetzt den konkreten Fehler jedoch durch die allgemeine Meldung „Speichern fehlgeschlagen“, während Oberfläche und `dataRef` bereits aktualisiert sind. Weitere Antworten bleiben möglich. Die Fehlermeldung wird nach späterem Erfolg nicht ausdrücklich zurückgesetzt.

**Verbesserung:** Konflikt und allgemeinen Speicherfehler unterscheiden. Sichtbar machen, welche Änderungen ungesichert sind; einen klaren Weg zu Export, Wiederholung oder kontrolliertem Neuladen anbieten. Im Konfliktfall die andere Sitzung weiterhin schützen. Bei fehlgeschlagener Antwortspeicherung nicht unbemerkt zur nächsten Aufgabe fortschreiten.

**Abnahme:** Zwei Fenster und ein vorübergehender Schreibfehler: keine fremden Daten überschrieben, kein irreführender Speichernachweis, erfolgreicher Wiederholungsversuch räumt den Fehlerzustand auf. **Aufwand: mittel.**

### D05 · P2 · Automatische Vorher-Sicherungen zugänglich machen

**Codebefund.** Vor Import und Reset entstehen Einträge `backup.import.<timestamp>` in IndexedDB (`src/lib/storage.ts:63–64`). Es fehlt ein Lese-, Export- oder Wiederherstellungsweg in der App. Die Rückfrage verspricht trotzdem eine Sicherung. Der bisherige Browsertest erwartet sogar ausdrücklich das Fehlen eines entsprechenden Buttons (`tests/journey.spec.ts:19`).

**Verbesserung:** In „Daten sichern“ die letzte Vorher-Sicherung mit Datum exportierbar bzw. nach Bestätigung wiederherstellbar machen. Eine begrenzte Aufbewahrung vorsehen, damit wiederholte Importe nicht dauerhaft vollständige Profile anhäufen. Das letzte brauchbare Backup erst nach erfolgreicher neuer Sicherung ersetzen.

**Abnahme:** Import/Reset → Vorher-Sicherung exportieren → Wiederherstellung erhält Karten, Fortschritt und laufende Runden. **Aufwand: mittel.**

### D06 · P2 · Rettungsweg bei unlesbarem Profil anbieten

**Codebefund.** Bei Lade-/Migrationsfehler bleibt `ready=false`; die Einstellungen samt Export und Import sind dann unerreichbar (`src/App.tsx:120,261`). Das Original wird geschützt, die Meldung verweist aber lediglich auf Browser-Einstellungen.

**Verbesserung:** „Erneut versuchen“, geschützten Rohdaten-/Backup-Export und kontrollierte Wiederherstellung einer gültigen Sicherung vorsehen. Das beschädigte Original bis zum erfolgreichen Ersatz erhalten. Ladefehler, Speicherverweigerung und ungültiges Format verständlich unterscheiden.

**Abnahme:** Defektes Testprofil bleibt exportierbar; ein Wiederherstellungsversuch verändert keine Daten, solange er nicht erfolgreich abgeschlossen ist. **Aufwand: mittel.**

### D07 · P3 · Schutz vor automatischer Speicherbereinigung prüfen

**Optionale technische Verbesserung.** Ein Aufruf von `navigator.storage.persist()` ist im untersuchten Speicherweg nicht vorhanden. Bei einem ausschließlich lokalen Lernstand kann dauerhafter Speicher zusätzlichen Schutz bieten, soweit der Browser ihn gewährt. Die API ist browserabhängig und ersetzt keine Sicherung. Siehe [MDN: StorageManager.persist()](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist).

**Verbesserung:** Nach sinnvoller Nutzung Verfügbarkeit und Freigabe prüfen; eine Ablehnung darf den Lernbetrieb nicht behindern. Keine Garantie gegen bewusst gelöschte Browserdaten anzeigen.

**Abnahme:** Unterstützter und nicht unterstützter Browser sowie verweigerte Freigabe funktionieren; Export bleibt der verlässliche Übertragungsweg. **Aufwand: klein bis mittel.**

## 4. PWA, Startgeschwindigkeit und Dauerbetrieb

### P01 · P2 · JavaScript nach tatsächlich benötigten Bereichen aufteilen

**Gemessener Buildbefund.** Ein Haupt-Chunk umfasst **2.102,92 kB**, komprimiert **547,08 kB**. CSS: **171,56 kB**, komprimiert **30,34 kB**. Workbox nimmt **28 Einträge mit 6.030,49 KiB** in den Precache auf. Das ist kein gemessener Langsamkeitsnachweis, aber eine unnötig große gemeinsame Startbasis.

`src/App.tsx` importiert Lernbereiche und Spiele statisch; `src/main.tsx` lädt App und Zugang gemeinsam. Dadurch werden auch beim PIN-Einstieg umfangreiche App-Inhalte geladen und verarbeitet.

**Verbesserung:** Größere Bereiche wie Tafelwerk, Games und N-Back bedarfsgerecht laden; bei Bedarf Inhaltskataloge aufteilen. Den vollständigen vorhandenen Offlinebestand weiterhin vorhalten. Code-Splitting allein verkleinert nicht automatisch den Gesamtcache. Workbox kann auch aufgeteilte Dateien vorab speichern; siehe [Workbox: Precaching](https://developer.chrome.com/docs/workbox/modules/workbox-precaching).

**Abnahme:** Initialer JavaScript-Transfer sinkt nachweisbar; auf einem älteren Gerät messen. Nach vollständiger Vorbereitung sind alle bisherigen Bereiche offline erreichbar. Chunk-Ladefehler erhalten einen verständlichen Wiederholungsweg. **Aufwand: mittel.**

### P02 · P2 · Offline-Bereitschaft nach Neustart korrekt anzeigen

**Bestätigter Anzeigefehler.** In den Einstellungen stand nach Reload wieder „Einmal vollständig online öffnen, danach offline üben“, obwohl die Seite bereits von einem aktiven Service Worker kontrolliert wurde. Ursache: `offlineReady` wird als flüchtiges Hook-Ereignis verwendet (`src/App.tsx:119,291`). Die tatsächlichen Offline-Starts bestanden.

**Verbesserung:** Bestehende Registrierung und Cache-Bereitschaft berücksichtigen. Zwischen „wird vorbereitet“, „offline bereit“ und tatsächlichem Einrichtungsfehler unterscheiden. Registrierung allein nicht pauschal mit vollständig vorhandenen Inhalten gleichsetzen.

**Abnahme:** Erstbesuch, erneuter Onlinebesuch und Offline-Neustart zeigen passende Aussagen. **Aufwand: klein bis mittel.**

### P03 · P3 · Installation und Versionsauskunft an den Zustand anpassen

**Codebefund und Komfortvorschlag.** `src/App.tsx:291` zeigt ohne Installationsereignis stets Android- und iPhone-Anweisungen, auch wenn die App bereits installiert läuft. Eine sichtbare Build-/Versionskennung fehlt in diesem Bereich; `public/release.json` existiert bereits als möglicher Ausgangspunkt.

**Verbesserung:** Installierten Zustand erkennen; auf dem passenden Gerät nur die relevante Anleitung zeigen. In den Einstellungen kompakt die tatsächlich laufende Version und gegebenenfalls die letzte erfolgreiche Updateprüfung nennen. Keine neue Startseitenanzeige erforderlich.

**Abnahme:** Browser/PWA und Android/iPhone unterscheiden sich sinnvoll; Versionsangabe passt zum ausgelieferten Build, auch nach Update und offline. **Aufwand: klein bis mittel.**

### P04 · P2 · Langzeitprofile und Schreibfrequenz messen

**Codebeleg mit ungemessener Leistungswirkung.** Zeitstände lösen teilweise jede Sekunde, zusätzlich alle fünf Sekunden, eine Speicherung des gesamten Profils aus (`src/App.tsx:139,150`). `src/lib/storage.ts:8,50–60` validiert, serialisiert/vergleicht und schreibt Gesamtstände. Statistische Runden und weitere Historien wachsen mit der Nutzung.

**Verbesserung:** Mit einem synthetischen Langzeitprofil Speichergröße, Transaktionsdauer und Warteschlange auf einem schwächeren Gerät messen. Erst bei nachgewiesenem Bedarf Schreibvorgänge bündeln oder Historien nach einem nachvollziehbaren Datenkonzept verdichten. Kritische Antworten und Ausgänge weiterhin zuverlässig sichern; keine pauschale Löschung alter Lerndaten.

**Abnahme:** Ein-/Ausblenden, Reload, Rundenabschluss und Mehrfensterkonflikt bleiben sicher; keine anwachsende Schreibwarteschlange. **Aufwand: mittel.**

## 5. Bedienung, Lesbarkeit und Barrierearmut

### U01 · P1 · Mindesthöhe der Starttasten bei Vergrößerung erhalten

**Bestätigter Darstellungsfehler.** Bei 320 × 568 funktioniert die Startseite. Bei 320 × 256 CSS-Pixeln werden die neun Tasten nach Scrollen als extrem flache, sich textlich überlagernde Streifen dargestellt. Das gesamte Raster ist dann nur etwa 56 Pixel hoch. `src/design/game-updates.css:10,64` erlaubt `min-height:0` und zieht bei geringer Viewporthöhe weitere Höhe ab.

**Verbesserung:** Eine lesbare Mindesthöhe erhalten und bei wenig Platz vertikal scrollen lassen. Der Wunsch „ohne Scrollen auf normalen Handys“ darf bei Vergrößerung nicht zum Verlust der Bedienbarkeit führen. Feste Navigation darf keine verbleibenden Inhalte überdecken.

**Standardbezug:** [W3C: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) erläutert unter anderem 320 CSS-Pixel Breite bei starker Vergrößerung. Der geprüfte Grenzfall ist ein konkreter Fehlerbefund, keine vollständige Konformitätsprüfung.

**Abnahme:** 320 × 568, 320 × 256, Querformat sowie echter 200-/400-%-Browserzoom: jede Taste ist lesbar und erreichbar; kein überlagerter Text. **Aufwand: klein bis mittel.**

### U02 · P2 · Fokus bei Ansichtswechseln und Rückkehr aus Nachschlagen erhalten

**Bestätigter Bedienbefund.** Nach per Tastatur gestartetem Training lag der Fokus auf `body`. Auch nach „Regel ansehen“ → Escape landete er dort statt auf dem Auslöser. `ReferenceDialog` versucht den Rückweg bereits, erfasst den Auslöser aber erst im Effekt (`src/App.tsx:301`); das Tafelwerk bewegt beim Öffnen selbst den Fokus (`src/components/Tafelwerk.tsx:49–55`).

**Verbesserung:** Den auslösenden Button vor dem Ansichts-/Dialogwechsel erfassen. Beim Start einer Runde die Aufgabenüberschrift sinnvoll fokussieren; beim Schließen zurück zum Auslöser. Die vorhandenen guten Dialogmuster wiederverwenden.

**Abnahme:** Gesamter Weg mit Tab, Enter und Escape; Fokusposition bleibt sichtbar und die nächste Tabtaste setzt am erwarteten Ort fort. Siehe [W3C: sichtbarer Fokus](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html). **Aufwand: klein bis mittel.**

### U03 · P2 · Browser-Zurück für Hauptansichten vereinheitlichen

**Bestätigter Bedienbefund.** Start → Einstellungen → Browser-Zurück verließ im Test die App und führte zur vorherigen leeren Seite. Der Ansichtswechsel ändert weder URL noch History. Nur einzelne Bereiche wie N-Back und laufender Lernkasten pflegen eigene History-Zustände (`src/App.tsx:165,279`; `src/components/LearningBox.tsx:17–18`).

**Verbesserung:** Für Hauptansichten ein einheitliches Zurückverhalten definieren, ohne neue Router-Abhängigkeit vorauszusetzen. Android-Systemtaste, Browser und sichtbare Rückwege sollen zusammenpassen. Runden und Eingaben dabei erhalten; die ausdrücklich gewünschte direkte Ausgangsfunktion bleibt direkt.

**Abnahme:** Einstellungen, Themenwahl, laufende Runde, Lernkasten, N-Back und Dialoge jeweils mit Zurück verlassen; keine doppelten History-Einträge oder verlorenen Runden. **Aufwand: mittel.**

### U04 · P2 · Kleine Hilfen und Rücktasten leichter treffbar machen

**Gemessener Komfortbefund.** Hilfe-Buttons sind mehrfach 36 × 36 Pixel groß; „Themen“ im Tafelwerk war 78 × 28 Pixel groß. Der Schwierigkeitsschalter maß 54 × 36 Pixel. Diese Werte liegen unter dem hier empfohlenen Komfortziel von 44 × 44 Pixeln.

**Verbesserung:** Wo möglich die tatsächliche Klickfläche vergrößern, ohne größere Symbole zu erzwingen. Besonders Hilfe und Rückwege sollten leicht zu treffen sein. Die bereits großen Antwort- und Navigationstasten beibehalten.

**Einordnung:** Unter 44 Pixeln ist nicht automatisch ein WCAG-AA-Verstoß. [W3C: Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) nennt 24 × 24 CSS-Pixel sowie Ausnahmen, etwa ausreichenden Abstand.

**Abnahme:** Gemessene Klickflächen und Abstände; kurzer Test mit einem echten Touchgerät. **Aufwand: klein.**

### U05 · P2 · Bedeutung der kleinen Kachelzahlen schneller verständlich machen

**Sichtbefund mit UX-Bewertung.** Fachkacheln kombinieren Rundenzahl, `0 : 0`, Roboter und Ladungsziffer. Games zeigt nummerierte Zähler. Assistive Beschriftungen sind überwiegend vorhanden, visuell sind die Bedeutungen jedoch erst über die Hilfe zu erschließen (`src/components/CalculatorKey.tsx:16–24`). Die Bossbeschriftung ist nur 10 Pixel groß (`src/design/section-navigation.css:66`).

**Verbesserung:** Im bestehenden Hilfedialog eine kleine Kachel mit direkt zugeordneten Bedeutungen zeigen oder die vorhandenen Erklärungen entsprechend konkretisieren. Wichtige Zustände nicht ausschließlich als Miniaturzahl vermitteln. Bestätigte Fachkürzel, Farben und Kachelanordnung erhalten.

**Abnahme:** Neue Nutzer können ohne mündliche Erklärung Rundenzahl, Siege/Niederlagen und Bossladung unterscheiden. **Aufwand: klein bis mittel.**

### U06 · P2 · Fortsetzen einer gespeicherten Runde vorher erkennbar machen

**Codebefund mit UX-Bewertung.** `src/App.tsx:198` nimmt eine passende gespeicherte Runde wieder auf; der Startbutton heißt trotzdem „Üben“. Auch der Lernkasten entscheidet im Hintergrund zwischen vorhandener und neuer Sitzung. Der Datenerhalt ist gut, die Wirkung des nächsten Klicks bleibt wenig sichtbar.

**Verbesserung:** Bei passender gespeicherter Runde „Fortsetzen“ bzw. „Runde fortsetzen“ verwenden und bei Bedarf die Position knapp anzeigen. Neue Runde und bewusster Neustart unterscheidbar halten. Dafür keine zusätzlichen Bestätigungen beim normalen Ausgang einführen.

**Abnahme:** Verlassen → Themen unverändert → Fortsetzen erhält Position und Entwurf; bewusster Neustart ist eindeutig. **Aufwand: klein bis mittel.**

### U07 · P2 · Nicht verfügbare Tafelwerk-Fächer schon in der Auswahl kenntlich machen

**Codebefund.** Sozialkunde, Biologie und Geographie sehen zunächst wie befüllte Fächer aus. Erst nach Auswahl erscheint „Noch keine Tafeln“ (`src/components/Tafelwerk.tsx:68–74`). Ein `title` nennt dies bereits, hilft auf Touchgeräten jedoch wenig; der zugängliche Name besteht nur aus dem Fachnamen.

**Verbesserung:** Die bestehenden Fachpositionen beibehalten und die fehlende Verfügbarkeit unmittelbar verständlich kennzeichnen, auch für assistive Technik. Weitere Tafeln erst bei belegtem Lernbedarf aufbauen; dieser Befund ist kein Auftrag, drei Fächer sofort zu füllen.

**Abnahme:** Vor dem Öffnen ist erkennbar, wo Nachschlageinhalte vorhanden sind. **Aufwand: klein.**

## 6. Lernen und praktische Erprobung

### L01 · P2 · Fachliche Abnahme und Zielabschluss verbindlich festhalten

**Offener Qualitätsnachweis.** Die Einstellungen nennen zutreffend selbst erstellte Übungen und ausstehende fachliche Freigabe. Historische Unterlagen beziehen sich auf unterschiedliche Zielgruppen/Abschlüsse. Strukturprüfungen und große Bestände beweisen keine vollständige Lehrplanabdeckung.

**Verbesserung:** Mit den Fachlehrkräften Zielgruppe, Abschluss, Themenabdeckung und geprüften Stand festhalten. Die vorhandenen acht Karten-Ähnlichkeitshinweise einzeln bewerten; ähnliche Fragen nicht automatisch löschen, wenn sie unterschiedliche Aspekte üben. Neue Aufgaben/Erklärungen eindeutig und mit plausiblen Ablenkantworten abnehmen.

**Abnahme:** Pro Fach nachvollziehbare Freigabe und offene Lücken; keine pauschale Behauptung vollständiger Prüfungsabdeckung. Bestehende IDs und Lernstände erhalten. **Aufwand: groß, fachlich.**

### L02 · P2 · Ruhiges Lesen und Denken in der Zeiterfassung fair behandeln

**Belegtes Verhalten, pädagogische Wirkung noch offen.** Die Aktivitätsmessung endet nach etwa 30 Sekunden ohne Eingabe (`src/App.tsx:139,150`). Wer länger nachdenkt oder eine Erklärung liest, sammelt daher nicht die gesamte Lernzeit. Die Statistik sagt dies inzwischen ausdrücklich; „Routine“ ist bereits korrekt von Fachkönnen getrennt.

**Verbesserung:** Mit Lernenden beobachten, ob diese Grenze ihren Arbeitsrhythmus angemessen abbildet. Gegebenenfalls begrenzte Lese-/Denkphasen anders berücksichtigen, ohne bloß offene Hintergrundseiten zu belohnen. Ebenso die Wirkung des Routine-Abzugs an vollständig inaktiven Tagen erproben. Keine automatische Änderung bestehender Werte aus dieser Analyse ableiten.

**Abnahme:** Ruhiges Arbeiten wird nicht durch unnötiges Tippen ersetzt; Hintergrund/Pausen bleiben ausgeschlossen und Altstände kompatibel. **Aufwand: mittel bis groß, Erprobung.**

### L03 · P3 · Ersten Einstieg anhand eines kurzen Nutzertests vereinfachen

**Hypothese.** Viele gleichzeitig auswählbare Themen und hohe Fälligkeitszahlen im Lernkasten können für neue Lernende unübersichtlich wirken. Im frischen Mathe-Lernkasten werden je Thema etwa 40–56 fällige Karten angezeigt. Das sind Bestandszahlen, keine Pflicht, alles sofort abzuarbeiten.

**Verbesserung:** Mit einer kleinen Gruppe drei Wege testen: erste Lernrunde starten, Fehler mit Hilfe verstehen und gespeicherte Runde fortsetzen. Prüfen, ob ein knapper Hinweis auf eine kurze Runde oder eine gezielte Themenwahl genügt. Keine verpflichtende Einführung oder neue Startseite ohne diesen Befund bauen.

**Abnahme:** Lernende finden diese drei Wege selbstständig und verstehen, dass fällige Karten nicht alle auf einmal erledigt werden müssen. **Aufwand: mittel, Erprobung.**

## 7. Tests und Wartbarkeit

### Q01 · P2 · Kritische Browserprüfungen vor Veröffentlichung ausführen

**Codebefund.** `.github/workflows/pages.yml:26–42` führt Unit-Tests und Build aus. Die Playwright-Tests `*.spec.ts` gehören nicht zum Vitest-Lauf. Offline, echtes Update, Sicherungen und Mehrfensterschutz sind dadurch kein automatisches Freigabekriterium.

**Verbesserung:** Nach dem Build eine kleine Auswahl der vorhandenen kritischen Browsertests ausführen, bevor eine Veröffentlichung freigegeben wird. Bei Fehlern brauchbare Trace-/Screenshot-Artefakte bereitstellen. Keine routinemäßige Verdoppelung sämtlicher Tests nötig. Bestehende Domain-, Base- und Pages-Einstellungen dabei nicht ungefragt verändern.

**Abnahme:** Ein bewusst gebrochener Offline-/Update-/Speicherfall stoppt die Freigabe. Der aktuell ausschließlich manuelle Deploy bleibt erhalten. **Aufwand: klein bis mittel.**

### Q02 · P2 · Veraltete PWA-Tests reparieren und neue Fehlerfälle absichern

**Bestätigter Testfehler.** `tests/pwa.spec.ts:10` sucht `Mathematik, Level …`; `CalculatorKey` nennt inzwischen abgeschlossene Runden. Der gezielte Lauf brach deshalb vor dem fachlichen Prüfschritt ab.

**Verbesserung:** Betroffene Selektoren an die aktuellen, zugänglichen Beschriftungen anpassen. Gezielte Regressionen für D01–D04 und U01 ergänzen; Wiederherstellung nach D05 bei deren Umsetzung prüfen. Tests sollen gespeicherten Zustand, Wiederaufnahme und unveränderte Originaldaten prüfen, nicht nur sichtbare Meldungen.

**Abnahme:** Reparierter PWA-Test erreicht tatsächlich Offline-Reload und Lernrunde. Neue Fälle schlagen am nachgewiesenen Fehler fehl und bestehen nach der Korrektur. **Aufwand: mittel.**

### Q03 · P2 · Aktuellen Produktstand von historischen Änderungsständen trennen

**Code-/Dokumentationsbefund.** `README.md` nennt in älteren Abschnitten weiterhin 75 Standardkarten, Datenformat 3 und frühere Lernformen; tatsächlich bestehen 1.216 Karten und Datenformat 7. Der aktuelle Mathe-Tafelbestand umfasst 44 Lektionen mit 51 Ansichten; ältere Prüfberichte nennen andere Zwischenstände. Mehrere „maßgebliche“ Ergänzungen müssen erst zeitlich zusammengesetzt werden.

**Verbesserung:** Einen kurzen verlässlichen Abschnitt zum aktuellen Funktions-, Daten- und Inhaltsstand pflegen. Historische Berichte als Historie behalten und eindeutig verlinken. Veraltete Zahlen in der aktuellen Einstiegserklärung ersetzen; keine früheren Entscheidungen still überschreiben.

**Abnahme:** Neue Mitwirkende erkennen ohne Vergleich vieler Änderungsberichte Navigation, aktuelle Datenversion, Inhaltsumfang und Veröffentlichungsweg. **Aufwand: klein bis mittel.**

## 8. Bereits gut gelöst – erhalten

- Offline-Start und echtes Service-Worker-Update mit Datenerhalt funktionieren in den gezielten Prüfungen. IndexedDB wird durch das Update nicht pauschal gelöscht.
- Migration und Speichern verwenden Transaktionen; konkurrierende Fenster dürfen fremde Änderungen nicht überschreiben.
- Der Zugang ist als lokale Unterrichtshürde angelegt, nicht als serverseitiger Schutz vertraulicher Inhalte. Aus diesem bewussten Modell wird hier kein vermeintlicher Authentifizierungsnotfall abgeleitet.
- Falsche Antworten bleiben bis zum manuellen Weitergehen stehen. Hilfe, Nachschlagen und Abschlussrückblick existieren bereits; diese Punkte aus dem Bericht vom 22.11. sind nicht erneut als fehlende Funktionen einzuplanen.
- „Normal/Knifflig“ und „Routine“ sind bereits verständlicher benannt. Neue Erklärungen haben die früheren reinen Antwortwiederholungen gezielt verbessert.
- Zentrale Palette, klar unterscheidbare Antwortaktionen, Pink-Variante, lokale Schriftdateien und Berücksichtigung reduzierter Bewegung sind vorhanden. Die Prüfung begründet keinen Austausch der gewünschten Gestaltung.
- Kartenerstellung hat beschriftete Felder und eine Verwerfbestätigung. Der Dateiimport besitzt trotz transparentem Dateifeld einen sichtbaren Fokusrahmen am umgebenden Bedienelement; der zunächst vermutete Fokusfehler bestätigte sich dort nicht.
- Die aktuelle Auswahl ist auf normalen kleinen Displays ohne horizontalen Überlauf erreichbar. Die Reflow-Korrektur soll diesen Normalfall erhalten.

## 9. Sinnvolle Reihenfolge für spätere Umsetzung

1. **D01–D04:** gespeicherte Hilfen, Reset-Fehler, Sicherungs-Roundtrip und verständliche Speicherzustände beheben; gezielte Datenregressionen aus Q02.
2. **U01–U04:** lesbare Vergrößerung, Fokus, Zurückwege und Touchflächen verbessern. Für Layout/Fokus eignen sich die Arbeitsweisen aus `$impeccable adapt` und `$impeccable harden`.
3. **D05–D06, P02 und U06:** Wiederherstellung, Offlineaussage und Fortsetzen verständlich zugänglich machen; bestehende Komponenten verwenden.
4. **Q01–Q03:** reale PWA-Prüfungen vor Veröffentlichung, reparierte Altprüfungen und einen aktuellen Produktstand etablieren.
5. **P01 und P04:** Startlast sowie Langzeitprofile messen und gezielt optimieren; Offlinefunktion und Datenkompatibilität weiter absichern. Passende Arbeitsweise: `$impeccable optimize`.
6. **U05, U07 und L01–L03:** Verständnis und fachliche Qualität mit Lehrkräften/Lernenden prüfen; daraus weitere Schritte ableiten. Optionale P3-Ergänzungen erst bei Nutzen priorisieren.
7. Nach den gewählten Änderungen gezielte Sichtprüfung mit `$impeccable polish`, passende Regressionen und eine tatsächliche Offline-/Update-Abnahme durchführen. Live-Erfolg erst nach Prüfung der veröffentlichten Fassung melden.

Diese Reihenfolge ist ein Vorschlag für Folgeaufträge. Die vorliegende Arbeit liefert ausschließlich die Analyse; keine der beschriebenen Produktänderungen wurde damit umgesetzt.
