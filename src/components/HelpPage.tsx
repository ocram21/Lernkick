import {boxHelpParagraphs} from '../study/boxHelp';
import {ExitButton} from './ExitButton';

// Current help content, including expandable sections.
export const helpSections=[
 {title:'Training und Schwierigkeit',paragraphs:[
  'Wähle Mathematik, Deutsch, Sozialkunde, Biologie oder Geographie. In Mathematik und Deutsch kannst du Themen auswählen. In Biologie, Geografie und Sozialkunde wählst du vor jeder neuen Fragenrunde einen oder mehrere Lernkomplexe. Die zehn Fragen werden ausschließlich aus deiner Auswahl gemischt. Mehrere Komplexe kommen möglichst ausgewogen vor. Üben setzt bei unveränderter Auswahl deine angefangene Runde fort. Eine andere Auswahl beginnt eine neue Runde; bereits verbuchte Erfolge bleiben erhalten. Die globale Schwierigkeit bleibt wirksam. Deutsch enthält auch Begriffe, Satzbau, Grammatik, Rechtschreibung und Sprichwörter. Lies die Rückmeldung nach deiner Antwort. Pause zeigt dir bisherige Aufgaben; danach kannst du fortsetzen.',
  'Normal und Knifflig stellen die Schwierigkeit global ein. Knifflig bietet anspruchsvollere Aufgaben in den Bereichen, die diese Einstellung unterstützen.']},
 {title:'Games',paragraphs:[
  'Wähle Zahlenpuzzle, Bildpuzzle oder Codeknacker direkt aus. Beim Puzzle schiebst du eine benachbarte Kachel in die Lücke. Ordne die Zahlen oder die Berglandschaft; unten rechts bleibt frei.',
  'Beim Codeknacker löst du zuerst einen Code aus drei unterschiedlichen Farben aus fünf. Nach einem Sieg folgt die zweite Stufe mit vier Farben aus sechs. Die Stufe bleibt für die laufende Runde fest. Tippe eine Position und danach eine Farbe an. Eine bereits verwendete Farbe wird getauscht. Prüfen bewertet alle ausgefüllten Positionen. Du hast zehn Versuche.',
  'Schwarz bedeutet: Farbe und Position stimmen. Weiß bedeutet: Farbe stimmt, Position nicht. Grau bedeutet: keine weitere passende Farbe. Bei noch offenen Versuchen sind alle Punkte grau und noch unbewertet. Die Rückmeldung gehört zu keiner bestimmten Position.',
  'Jede gewonnene Puzzle- oder Codeknacker-Runde bringt einmal 100 Score-Punkte. In Sokoban bringt jedes der 155 Microban-Level einmalig 100 Punkte. Verlieren oder Abbrechen bringt keine Punkte. Die vier Zahlen auf der Games-Kachel zählen Siege je Spiel. Spielstände bleiben beim Wechseln und Neuladen erhalten. Die angezeigte Taste startet eine neue Runde oder die nächste Stufe.']},
 {title:'Weitere Spiele',paragraphs:[
  'Galgenraten: Finde das Wort mit den Buchstabentasten. Im Deutschlandquiz ordnest du zuerst die Bundesländer und dann ihre Hauptstädte zu.',
  'Dual N-Back: Vergleiche Position und Ton mit dem Reiz N Schritte zuvor. Melde passende Positionen und Töne getrennt. 1-Back und 2-Back sind direkt wählbar; 3-Back wird nach bestandenem 2-Back frei. Markierungen auf der Startseite zeigen gemeisterte Stufen.']},
 {title:'Lernkasten',paragraphs:boxHelpParagraphs},
 {title:'Score und Routine',paragraphs:[
  'Score zählt deine Punkte aus dem Training und den Games. Routine zeigt erfasste Übungszeit, nicht dein Fachkönnen. Auch eine kurze Runde ist sinnvoll. Jede erfasste aktive Übezeit erhöht die Routine sofort – auch kurze Einheiten. 30 Minuten entsprechen etwa 14,3 Prozentpunkten. Mehrere Einheiten zählen zusammen, bis höchstens 100 %.',
  'Nur ein vollständig vergangener Tag ohne erfasste Übezeit senkt den bestehenden Routine-Wert um 10 %, zum Beispiel von 80 % auf 72 %. Pausen, Hintergrund und lange Untätigkeit zählen nicht.']},
 {title:'Bosskampf und Statistik',details:true,paragraphs:[
  'Zwei vollständig abgeschlossene Runden in einem Fach laden dessen Roboter. Sobald ein Fach geladen ist, kannst du Bosskampf einschalten und dieses Fach wählen. Du hast drei Minuten für zehn Aufgaben; acht richtige Antworten gewinnen. Ein beendeter Kampf verbraucht diese Ladung. Beim Abbrechen bleibt sie erhalten.',
  'Auf den Fachkacheln: Die große Zahl zählt Runden, die Zahlen mit Doppelpunkt bedeuten Boss-Siege : Niederlagen. Der Roboter zählt die Ladung bis zwei. Die Games-Zahlen 1, 2, 3 und 4 stehen für die vier Spiele und deren Siege.',
  'Die große Zahl auf einer Fachkachel zählt abgeschlossene Runden seit Beginn der Erfassung. Daneben stehen gewonnene und verlorene Bosskämpfe. Der Roboter zeigt die Ladung von null bis zwei.',
  'Tippe auf Score oder Routine für die Monatsstatistik. Wähle einen Monat und einen Bereich. Die Tagesbalken zeigen deine erfassten Übungsminuten. Sie stammen aus vollständig abgeschlossenen Runden und beendeten Bosskämpfen. Unvollständige Runden, Pausen, Hintergrund und lange Untätigkeit zählen dort nicht. Frühere Zeiten werden nicht geschätzt.']},
 {title:'Einstellungen und Sicherung',paragraphs:[
  'Kompakt verringert die Abstände. Unter Design auswählen wählst du Klassik, Pink, Aluminium oder Retro. Deine Lernstände bleiben dabei erhalten.',
  'Deine Daten liegen nur auf diesem Gerät. Exportiere regelmäßig eine Sicherung. Importieren übernimmt eine zuvor gespeicherte Sicherung. Es gibt keine automatische Synchronisierung. Daten löschen setzt Lernstände zurück; die Rückfrage zeigt dir, was erhalten bleibt.']},
 {title:'App installieren und offline lernen',details:true,paragraphs:[
  'Öffne die App einmal vollständig online. Android: Browser-Menü, App installieren. iPhone: Safari, Teilen, Zum Home-Bildschirm. Danach kannst du offline üben. App aktualisieren lädt eine neue Version; deine gespeicherten Lernstände bleiben erhalten.']}
];
const trainingNotes=[
 {title:'Training und Schwierigkeit',text:'Fach und Themen mit den Schaltern wählen. Gleiche Auswahl setzt die Runde fort. Normal oder Knifflig stellt die Schwierigkeit ein.'},
 {title:'Games',text:'Zahlenpuzzle, Bildpuzzle, Codeknacker oder Sokoban wählen. Sokoban: 155 Microban-Level von David W. Skinner, mit Pfeiltasten oder Wischen. 100 Punkte je erstmals gelöstem Level.'},
 {title:'Weitere Spiele',text:'Galgenraten, Deutschlandquiz und Dual N-Back sind direkt wählbar.'},
 {title:'Score und Routine',text:'Score zählt Punkte. Routine misst Zeit, nicht Können: Jede erfasste Übezeit zählt sofort. 30 Minuten ergeben etwa 14,3 Prozentpunkte. Nur Tage ohne Übezeit: 10 % weniger Routine.'},
 {title:'Bosskampf',text:'Nach zwei vollständigen Runden je Fach: Glühbirne einschalten und Fach wählen. Drei Minuten, zehn Aufgaben; acht richtige gewinnen. Abbruch erhält die Ladung.'},
 {title:'Kachelzahlen',text:'Fach: große Zahl = Runden; Doppelpunkt = Boss-Siege : Niederlagen; Roboter = Ladung bis zwei. Games: Siege in Spiel 1, 2, 3 und 4.'},
 {title:'Statistik',text:'Score oder Routine antippen: erfasste Übungszeit und Bosskämpfe nach Monat und Bereich ansehen.'}
];
export function HelpContent({scope}:{scope:'training'|'settings'}){
 if(scope==='training')return <div className="training-help-points">{trainingNotes.map(note=><p key={note.title}><strong>{note.title}:</strong> {note.text}</p>)}</div>;
 const sections=helpSections.filter(section=>['Einstellungen und Sicherung','App installieren und offline lernen'].includes(section.title));
 return <>{sections.map(section=>section.details?<details key={section.title} className="install-help"><summary>{section.title}</summary>{section.paragraphs.map(text=><p key={text}>{text}</p>)}</details>:<div key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(text=><p key={text}>{text}</p>)}</div>)}</>;
}
export function HelpPage({onExit}:{onExit:()=>void}){
 return <section className="help-page concise-help"><ExitButton onClick={onExit}/><h1>Hilfe zu den Einstellungen</h1><HelpContent scope="settings"/></section>;
}
