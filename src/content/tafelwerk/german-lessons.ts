export type GermanItem = { term: string; example: string; note: string; emphasis?: string };
export type GermanLesson = {
  id: string;
  category: 'grammatik' | 'lesen' | 'schreiben';
  title: string;
  goal: string;
  items: GermanItem[];
};

export const germanCategories = [{id:'grammatik',title:'Grammatik'},{id:'lesen',title:'Lesen'},{id:'schreiben',title:'Schreiben'}] as const;

// Reine Nachschlagebeispiele: keine Aufgaben, Bewertung oder Lösungsschalter.
export const germanLessons: GermanLesson[] = [
  {id:'DEU-01',category:'grammatik',title:'Die zehn Wortarten',goal:'Wortarten an kurzen Beispielen erkennen.',items:[
    {term:'Nomen',example:'der Bus',note:'Namenwort; groß.'},
    {term:'Verb',example:'fahren · sein',note:'Tätigkeit, Zustand.'},
    {term:'Adjektiv',example:'ein roter Bus',emphasis:'roter',note:'Eigenschaft.'},
    {term:'Artikel',example:'der · ein',note:'Begleitet Nomen.'},
    {term:'Pronomen',example:'sie · wir',note:'Stellvertreter.'},
    {term:'Numerale',example:'drei Busse',emphasis:'drei',note:'Zahlwort.'},
    {term:'Adverb',example:'heute · dort',note:'Zeit, Ort usw.'},
    {term:'Präposition',example:'mit dem Bus',emphasis:'mit',note:'Verhältnis; mit + Dativ.'},
    {term:'Konjunktion',example:'und · weil',note:'Verbindet.'},
    {term:'Interjektion',example:'Oh!',note:'Ausruf.'}
  ]},
  {id:'DEU-02',category:'grammatik',title:'Satzglieder: Umstellprobe',goal:'Die Teile eines Satzes und ihre Funktion.',items:[
    {term:'Subjekt',example:'Mia liest ein Buch.',emphasis:'Mia',note:'Mia ist hier das Subjekt; es steht im Nominativ.'},
    {term:'Prädikat',example:'Mia liest ein Buch.',emphasis:'liest',note:'Das Verb sagt hier, was Mia tut.'},
    {term:'Akkusativobjekt',example:'Mia liest ein Buch.',emphasis:'ein Buch',note:'Ergänzt hier das Verb lesen.'},
    {term:'Zeitangabe · Umstellprobe',example:'Am Morgen liest Mia ein Buch.',emphasis:'Am Morgen',note:'Auch möglich: Mia liest am Morgen ein Buch. „Am Morgen“ bleibt eine Einheit.'}
  ]},
  {id:'DEU-03',category:'grammatik',title:'Die vier Fälle',goal:'Derselbe Hund in vier Fällen.',items:[
    {term:'Nominativ',example:'Der Hund schläft.',emphasis:'Der Hund',note:'Das Subjekt steht im Nominativ.'},
    {term:'Genitiv',example:'Das Fell des Hundes glänzt.',emphasis:'des Hundes',note:'Zeigt hier die Zugehörigkeit.'},
    {term:'Dativ',example:'Ich helfe dem Hund.',emphasis:'dem Hund',note:'Das Verb helfen verlangt den Dativ.'},
    {term:'Akkusativ',example:'Ich sehe den Hund.',emphasis:'den Hund',note:'Das Verb sehen verlangt hier den Akkusativ.'}
  ]},
  {id:'DEU-04',category:'grammatik',title:'Hauptsatz und Nebensatz',goal:'Das gebeugte Verb und die Satzgrenze erkennen.',items:[
    {term:'Hauptsatz',example:'Mia bleibt zu Hause.',emphasis:'bleibt',note:'Im Aussagesatz steht das gebeugte Verb an zweiter Satzgliedstelle.'},
    {term:'Nebensatz nach dem Hauptsatz',example:'Mia bleibt zu Hause, weil sie krank ist.',emphasis:'ist',note:'Das Komma trennt die Sätze. Nach weil steht das gebeugte Verb am Ende.'},
    {term:'Nebensatz vor dem Hauptsatz',example:'Weil Mia krank ist, bleibt sie zu Hause.',emphasis:'bleibt',note:'Nach dem vorangestellten Nebensatz folgt im Hauptsatz direkt das gebeugte Verb.'}
  ]},
  {id:'DEU-06',category:'grammatik',title:'Fünf häufige Zeitformen',goal:'Zeitformen am gleichen Verb vergleichen.',items:[
    {term:'Präsens',example:'Ich spiele.',note:'Gegenwart; mit Zeitangabe auch Zukunft.'},
    {term:'Präteritum',example:'Ich spielte.',note:'Vergangenheit; oft in Erzählungen.'},
    {term:'Perfekt',example:'Ich habe gespielt.',note:'haben oder sein + Partizip II; Vergangenheit.'},
    {term:'Plusquamperfekt',example:'Ich hatte gespielt.',note:'hatte oder war + Partizip II; vor einem vergangenen Ereignis.'},
    {term:'Futur I',example:'Ich werde spielen.',note:'werden + Infinitiv; Zukunft oder Vermutung.'}
  ]}
  ,{id:'DEU-07',category:'grammatik',title:'Groß und klein',goal:'Schreibweisen prüfen.',items:[
    {term:'Nomen',example:'das Lernen',note:'Nomen und nominalisierte Verben schreibt man groß.'},
    {term:'Satzanfang',example:'Heute regnet es.',note:'Das erste Wort eines Satzes beginnt groß.'},
    {term:'Adjektiv',example:'ein heller Raum',note:'Adjektive schreibt man normalerweise klein.'},
    {term:'Probe',example:'beim Lesen',note:'Ein Begleiter wie „beim“ zeigt oft eine Nominalisierung an.'}
  ]},
  {id:'DEU-08',category:'grammatik',title:'Kommas setzen',goal:'Häufige Kommaregeln anwenden.',items:[
    {term:'Aufzählung',example:'Äpfel, Birnen und Brot',note:'Zwischen gleichrangigen Teilen steht ein Komma; vor „und“ meist nicht.'},
    {term:'Nebensatz',example:'Ich lerne, weil morgen ein Test ist.',note:'Ein Komma trennt Haupt- und Nebensatz.'},
    {term:'Einschub',example:'Mia, meine Freundin, hilft.',note:'Ein nachgestellter Zusatz wird mit Kommas eingeschlossen.'}
  ]},
  {id:'DEU-09',category:'grammatik',title:'Verbformen und Aussage',goal:'Aussageweisen unterscheiden.',items:[
    {term:'Indikativ',example:'Sie kommt heute.',note:'Stellt etwas als Tatsache oder Behauptung dar.'},
    {term:'Konjunktiv',example:'Sie sagt, sie komme heute.',note:'Kann eine Aussage als indirekte Rede wiedergeben.'},
    {term:'Imperativ',example:'Komm bitte!',note:'Drückt eine Aufforderung oder Bitte aus.'}
  ]},
  {id:'DEU-10',category:'grammatik',title:'Sprachliche Mittel',goal:'Mittel erkennen und Wirkung erklären.',items:[
    {term:'Vergleich',example:'stark wie ein Bär',note:'Vergleicht mit „wie“ und hebt eine Eigenschaft hervor.'},
    {term:'Personifikation',example:'Der Wind singt.',note:'Etwas Nichtmenschliches erhält eine menschliche Eigenschaft.'},
    {term:'Übertreibung',example:'Ich warte schon ewig.',note:'Verstärkt eine Aussage; die Wartezeit ist nicht wörtlich gemeint.'},
    {term:'Wirkung',example:'Das betont die Stärke.',note:'Benenne das Mittel und erkläre seine Wirkung im Zusammenhang.'}
  ]},
  {id:'DEU-11',category:'grammatik',title:'Wörter und Wortfamilien',goal:'Bedeutungen und Beziehungen erkennen.',items:[
    {term:'Synonym',example:'mutig – tapfer',note:'Ähnliche Bedeutung; prüfe, ob das Wort im Satz passt.'},
    {term:'Gegenteil',example:'hell – dunkel',note:'Das Gegenwort drückt eine entgegengesetzte Bedeutung aus.'},
    {term:'Wortfamilie',example:'fahren · Fahrt · Fahrer',note:'Verwandte Wörter teilen einen Wortstamm.'},
    {term:'Standardsprache',example:'Ich habe keine Zeit.',note:'In sachlichen Texten Umgangssprache passend ersetzen.'}
  ]},
  {id:'DEU-12',category:'lesen',title:'Texte verstehen',goal:'Eine Textaufgabe Schritt für Schritt lösen.',items:[
    {term:'Aufgabe lesen',example:'Was wird gefragt?',note:'Achte auf Arbeitsaufträge wie nennen, erklären oder begründen.'},
    {term:'Text lesen',example:'Wer? Was? Warum?',note:'Markiere wichtige Aussagen und kläre unbekannte Wörter im Zusammenhang.'},
    {term:'Antwort finden',example:'Die passende Stelle suchen',note:'Antworte auf die Frage und bleibe bei den Informationen des Textes.'},
    {term:'Kontrollieren',example:'Ist die Antwort vollständig?',note:'Schreibe, falls verlangt, in ganzen Sätzen und mit eigenen Worten.'}
  ]},
  {id:'DEU-13',category:'lesen',title:'Textbelege und Zitate',goal:'Eine Aussage am Text belegen.',items:[
    {term:'Aussage',example:'Mia ist erleichtert.',note:'Beantworte zuerst die Frage mit einer eigenen Aussage.'},
    {term:'Beleg',example:'„Endlich geschafft“ (Z. 4).',note:'Übernimm passende Wörter genau und setze sie in Anführungszeichen.'},
    {term:'Zeilenangabe',example:'(Z. 4–5)',note:'Nenne die Zeile oder den Zeilenbereich der Fundstelle.'},
    {term:'Erklärung',example:'Das zeigt ihre Erleichterung.',note:'Erkläre, wie die Textstelle deine Aussage stützt.'}
  ]},
  {id:'DEU-14',category:'lesen',title:'Wörter im Zusammenhang',goal:'Bedeutung im Text erschließen.',items:[
    {term:'Umgebung lesen',example:'Der Plan fiel ins Wasser.',note:'Lies auch die Sätze davor und danach.'},
    {term:'Sinn erklären',example:'Der Plan konnte nicht stattfinden.',note:'Eine Redewendung ist oft nicht wörtlich gemeint.'},
    {term:'Pronomen zuordnen',example:'Mia trifft Kim. Sie winkt.',note:'Prüfe, auf wen sich „sie“ bezieht. Manchmal bleibt das ohne Kontext offen.'}
  ]},
  {id:'DEU-15',category:'lesen',title:'Diagramme verstehen',goal:'Angaben richtig entnehmen.',items:[
    {term:'Überblick',example:'Titel und Quelle',note:'Worum geht es? Wer hat die Daten wann erhoben?'},
    {term:'Ablesen',example:'Achsen · Einheit · Legende',note:'Prüfe die Skala und lies Werte mit ihrer Einheit ab.'},
    {term:'Vergleichen',example:'20 % gegenüber 30 %',note:'Der Unterschied beträgt 10 Prozentpunkte.'},
    {term:'Deuten',example:'Was zeigen die Daten?',note:'Unterscheide sichtbare Ergebnisse von möglichen Erklärungen.'}
  ]},
  {id:'DEU-16',category:'schreiben',title:'Inhaltsangabe',goal:'Einen Text knapp zusammenfassen.',items:[
    {term:'Einleitung',example:'Textsorte · Titel · Thema',note:'Nenne auch Autor und Erscheinungsjahr, sofern angegeben.'},
    {term:'Hauptteil',example:'Das Wichtigste in Reihenfolge',note:'Fasse sachlich und mit eigenen Worten zusammen; keine Einzelheiten anhäufen.'},
    {term:'Zeitform',example:'Die Figur verlässt das Haus.',note:'Schreibe grundsätzlich im Präsens.'},
    {term:'Prüfen',example:'Keine eigene Meinung',note:'Keine Spannung erzeugen und nichts hinzuerfinden.'}
  ]},
  {id:'DEU-17',category:'schreiben',title:'Stellung nehmen',goal:'Eine Meinung begründet darstellen.',items:[
    {term:'Thema und Meinung',example:'Ich finde das sinnvoll.',note:'Nenne die Frage und deinen Standpunkt klar.'},
    {term:'Begründung',example:'Das spart Zeit, weil …',note:'Erkläre, warum du so denkst.'},
    {term:'Beispiel',example:'Zum Beispiel auf dem Schulweg …',note:'Veranschauliche dein Argument mit einem passenden Beispiel.'},
    {term:'Schluss',example:'Deshalb bin ich dafür.',note:'Fasse deine Position zusammen und prüfe den Aufgabenauftrag.'}
  ]},
  {id:'DEU-18',category:'schreiben',title:'Eine Figur beschreiben',goal:'Eigenschaften mit Belegen darstellen.',items:[
    {term:'Vorstellen',example:'Name und Rolle',note:'Nenne die Figur und ihre Rolle im Text.'},
    {term:'Beschreiben',example:'Sie hilft ihrem Bruder.',note:'Beschreibe wichtige Handlungen, Beziehungen und Eigenschaften.'},
    {term:'Begründen',example:'Das wirkt hilfsbereit.',note:'Stütze deine Einschätzung mit passenden Textstellen.'},
    {term:'Form',example:'sachlich · Präsens',note:'Schreibe in ganzen Sätzen und vermeide bloßes Nacherzählen.'}
  ]},
  {id:'DEU-19',category:'schreiben',title:'Tagebuch und Fortsetzung',goal:'Aus einer vorgegebenen Sicht schreiben.',items:[
    {term:'Auftrag',example:'Wer erzählt?',note:'Übernimm die verlangte Perspektive und Textform.'},
    {term:'Tagebuch',example:'Heute war ein seltsamer Tag.',note:'Schreibe aus der Ich-Sicht über Erlebnisse und passende Gefühle.'},
    {term:'Fortsetzung',example:'Am nächsten Morgen …',note:'Schließe an die Handlung an; Figuren und Ereignisse müssen passen.'},
    {term:'Prüfen',example:'Passt es zum Ausgangstext?',note:'Halte Vorgaben zu Zeitform, Umfang und Inhalt ein.'}
  ]},
  {id:'DEU-20',category:'schreiben',title:'Bewerbung und Brief',goal:'Formelle Texte passend gestalten.',items:[
    {term:'Rahmen',example:'Absender · Empfänger · Datum',note:'Betreff, passende Anrede und Grußformel gehören dazu.'},
    {term:'Anliegen',example:'Bewerbung um ein Praktikum',note:'Nenne den Anlass und die Stelle oder das konkrete Anliegen.'},
    {term:'Begründung',example:'Ich arbeite gern im Team.',note:'Erkläre Interesse und passende Stärken möglichst mit Beispielen.'},
    {term:'Kontrolle',example:'Freundliche Grüße',note:'Höflich und sachlich schreiben; Rechtschreibung und Angaben prüfen.'}
  ]},
  {id:'DEU-21',category:'schreiben',title:'Texte überarbeiten',goal:'Eigene Antworten überprüfen.',items:[
    {term:'Aufgabe',example:'Sind alle Teile beantwortet?',note:'Prüfe Inhalt, verlangte Textform und gegebenenfalls Textbelege.'},
    {term:'Ausdruck',example:'klare, vollständige Sätze',note:'Schreibe passend zur Situation und vermeide unnötige Wiederholungen.'},
    {term:'Sprache',example:'Zeitform · Satzzeichen',note:'Kontrolliere Rechtschreibung, Großschreibung und Kommas.'}
  ]}
  ,{id:'DEU-22',category:'grammatik',title:'Rechtschreibung prüfen',goal:'Wörter mit Strategien prüfen.',items:[
    {term:'Verlängern',example:'Hund → Hunde',note:'Die längere Form macht das d hörbar.'},
    {term:'Ableiten',example:'Häuser → Haus',note:'Verwandte Wörter helfen bei ä und äu.'},
    {term:'Wortstamm',example:'fahren · fährt',note:'Verwandte Wörter haben oft einen gemeinsamen Stamm.'},
    {term:'Merken',example:'Vogel · Fahrrad',note:'Nicht jede Schreibweise lässt sich einfach herleiten.'}
  ]},
  {id:'DEU-23',category:'grammatik',title:'Wörtliche Rede',goal:'Rede und Begleitsatz richtig setzen.',items:[
    {term:'Begleitsatz zuerst',example:'Mia sagt: „Ich komme.“',note:'Doppelpunkt vor der wörtlichen Rede.'},
    {term:'Begleitsatz danach',example:'„Ich komme“, sagt Mia.',note:'Nach der Rede steht ein Komma vor dem Begleitsatz.'},
    {term:'Frage oder Ausruf',example:'„Kommst du?“, fragt Mia.',note:'Frage- oder Ausrufezeichen bleibt in der Rede stehen.'}
  ]},
  {id:'DEU-24',category:'grammatik',title:'Aktiv und Passiv',goal:'Handlung und Vorgang unterscheiden.',items:[
    {term:'Aktiv',example:'Mia öffnet die Tür.',note:'Der Satz nennt, wer handelt.'},
    {term:'Vorgangspassiv',example:'Die Tür wird geöffnet.',note:'Der Vorgang steht im Mittelpunkt.'},
    {term:'Bildung',example:'werden + Partizip II',note:'Präsens: wird geöffnet. Die handelnde Person kann mit „von“ folgen.'}
  ]},
  {id:'DEU-25',category:'lesen',title:'Sachtext auswerten',goal:'Informationen und Argumente erfassen.',items:[
    {term:'Überblick',example:'Titel · Thema · Quelle',note:'Lies Überschrift und Text vollständig.'},
    {term:'Kernaussage',example:'Was ist die Hauptaussage?',note:'Fasse den wichtigsten Gedanken in eigenen Worten zusammen.'},
    {term:'Argumente',example:'Behauptung und Begründung',note:'Suche die Gründe und Beispiele, die der Text nennt.'},
    {term:'Belegen',example:'Passende Textstelle finden',note:'Beantworte die Aufgabe und nenne bei Bedarf Zeilen.'}
  ]},
  {id:'DEU-26',category:'schreiben',title:'Mit Gegenargumenten umgehen',goal:'Eine andere Sicht fair einbeziehen.',items:[
    {term:'Standpunkt',example:'Ich bin für mehr Bäume.',note:'Nenne deine Meinung zur Frage.'},
    {term:'Andere Sicht',example:'Bäume brauchen Platz.',note:'Stelle ein Gegenargument sachlich dar.'},
    {term:'Abwägen',example:'Trotzdem spenden sie Schatten.',note:'Erkläre, warum dein Grund für dich stärker wiegt.'},
    {term:'Schluss',example:'Deshalb bin ich dafür.',note:'Fasse deine begründete Position zusammen.'}
  ]},
  {id:'DEU-27',category:'schreiben',title:'Diagramm beschreiben',goal:'Daten geordnet in Worte fassen.',items:[
    {term:'Einleitung',example:'Das Diagramm zeigt …',note:'Nenne Thema, Quelle und Zeitraum, soweit angegeben.'},
    {term:'Wichtigste Werte',example:'30 % wählen A, 20 % B.',note:'Nenne Werte mit Einheit und vergleiche sie.'},
    {term:'Unterschied',example:'A liegt 10 Prozentpunkte vor B.',note:'Vergleiche Prozentwerte mit Prozentpunkten.'},
    {term:'Deutung',example:'Eine mögliche Ursache ist …',note:'Trenne Daten und Vermutungen klar.'}
  ]}
];
