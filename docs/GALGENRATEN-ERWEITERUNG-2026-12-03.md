# Galgenraten: mehr Vielfalt · 03.12.2026

- Aktiver Bestand von 40 auf 100 Wörter pro Stufe erweitert: insgesamt 200 statt 80 Begriffe. Je 60 neue Wörter mit eigenem Hinweis und Zusatzhilfe, aus Alltag, Beruf, Natur, Zusammenleben und Fachwissen.
- Auswahl bevorzugt ungespielte Wörter. Sobald alle bekannt sind, werden die am längsten nicht gespielten Wörter zuerst berücksichtigt. Bei gleich altem Ergebnis bevorzugt sie seltener gespielte Begriffe, danach entscheidet der Zufall. Das gerade gespielte Wort wird ausgeschlossen.
- Auswahl verwendet vorhandene gespeicherte Ergebnisse, auch für archivierte Fassungen desselben Wortes. Keine zusätzliche Historie und keine Änderung des Datenformats. Unterschiedliche frühere Spielhäufigkeiten führen nicht zum dauernden Wiederholen eines kleinen Teilbestands.
- Gleiche Auswahlregel beim Wechsel zwischen Normal und Knifflig. Laufende Runden, archivierte Wörter, Buchstabeneingaben, zehn Fehlversuche, freiwillige Hilfe und bisherige Punkte bleiben erhalten.
- Keine neue Pflichtauswahl oder zusätzliche Spielansicht: der gewohnte schnelle Einstieg bleibt.

Prüfung: Produktionsbuild; 28 gezielte Unit-Tests zu Wortbestand, Umlauten/ß, kompletter Rotation über zwei Durchgänge und Sicherungs-Roundtrips sowie Stufenwechsel. Browserprüfungen decken 40 aufeinanderfolgende Runden einschließlich Reload und Offlinebetrieb, bestehende Eingaben/Gewinn/Niederlage und die längsten neuen Hinweise auf einem kleinen Handy ab. In der CI laufen die neuen Browserfälle vor einer Veröffentlichung mit.
