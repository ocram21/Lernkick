# Vollständige Microban-Sammlung · 10.12.2026

Sokoban umfasst nun alle 155 Level der ursprünglichen Microban-Sammlung von David W. Skinner (2000), statt nur der ersten 30. 125 Level sind hinzugekommen. Andere Sammlungen wie Microban II–IV sind nicht Teil dieser Erweiterung.

Quelle: [microban.txt auf GitHub](https://github.com/stahta01/sokoban-1/blob/master/data/sokoban/levels/microban.txt), Blob-SHA `c362c7763ec40c055ef9641ce14dea7819bb6823`. Übernommen wurden ausschließlich Spielfeldzeilen, keine Programmcodes. Titel/Kommentare aus der Textdatei werden nicht als Spielfeld interpretiert. Der Quellenhinweis im Spiel bleibt kurz.

Die ersten 30 Level sind exakt unverändert, inklusive Leerzeichen und Positionen. Ihre kompakte JSON-Darstellung hat SHA-256 `f478748c1468898a14c0f1f708583af93c6d607fd07b90b1304b39cdde8727c8`; ein Regressionstest sichert dies ab. Vorhandene Levelnummern, Spielstände, zurückgelegte Schritte, Erfolge und einmalige Punktevergaben behalten ihre Bedeutung. Wer die bisherigen 30 Level abgeschlossen hat, kann zu Level 31 weitergehen. Kein Datenformatwechsel und kein Zurücksetzen des Fortschritts.

Levelanzahl und Speichergrenzen richten sich nach dem vollständigen Bestand. Die feste Reihenfolge bleibt: nächster Level nur nach dem Sieg; nach Level 155 gibt es keinen Rücksprung. Alle Level werden offline vorab gespeichert. Für große Spielfelder nutzt das Spiel im Handy-Querformat die gesamte linke Fläche neben der Steuerung.

Validierung: Produktionsbuild, 17 gezielte Unit-Tests (unter anderem Struktur sämtlicher 155 Level, unveränderte Anfangslevel, Übergang 30 → 31 und Ende der Sammlung). Elf unterschiedliche Browserfälle: bestehende Speicherung, Touchsteuerung, Punkte und alte Spielstände sowie die neue Fortsetzung offline und Level 155 auf 320 × 568, 390 × 844 und 844 × 390. Die korrigierten neuen Fälle wurden gezielt wiederholt; große Hoch-/Querformatansicht zusätzlich visuell kontrolliert. Die Levelgeometrie und Startzustände wurden für alle 155 geprüft; keine vollständige manuelle Durchspielung aller Rätsel.
