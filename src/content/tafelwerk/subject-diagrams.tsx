import type {ReactNode} from 'react';

export type DiagramSubject = 'Biologie' | 'Geographie' | 'Sozialkunde';
type Diagram = {id:string;subject:DiagramSubject;title:string;summary:string; drawing:ReactNode};
const Label=({x,y,children}:{x:number;y:number;children:ReactNode})=><text x={x} y={y}>{children}</text>;
const Box=({x,y,w=140,h=38,children}:{x:number;y:number;w?:number;h?:number;children:ReactNode})=><g><rect x={x} y={y} width={w} height={h} rx="7" className="diagram-box"/><text x={x+w/2} y={y+h/2+5} textAnchor="middle">{children}</text></g>;
const Arrow=({x1,y1,x2,y2}:{x1:number;y1:number;x2:number;y2:number})=><line x1={x1} y1={y1} x2={x2} y2={y2} className="diagram-arrow" markerEnd="url(#diagram-arrow)"/>;

export const subjectDiagrams:Diagram[]=[
{id:'bio-auge',subject:'Biologie',title:'Das Auge',summary:'Die Iris regelt den Lichteinfall. Die Linse bündelt das Licht auf der Netzhaut; der Sehnerv leitet Signale zum Gehirn.',drawing:<>
 <path className="diagram-shape" d="M52 140 C70 66 138 43 199 58 C252 70 274 115 270 150 C266 199 222 229 166 225 C111 223 73 196 52 140Z"/>
 <path className="diagram-accent" d="M52 140 Q63 105 78 98 Q68 138 78 178 Q61 171 52 140Z"/><ellipse cx="109" cy="140" rx="13" ry="37" className="diagram-fill"/><path className="diagram-line" d="M93 100 L93 119 M93 161 L93 180 M248 92 Q278 140 248 188 M269 139 L312 139"/>
 <path className="diagram-ray" d="M15 120 L95 132 L247 140 M15 160 L95 148 L247 140"/>
 <Label x={9} y={105}>Licht</Label><Label x={9} y={214}>Hornhaut</Label><path className="diagram-line" d="M63 202 L70 175"/><Label x={75} y={48}>Iris / Pupille</Label><path className="diagram-line" d="M118 53 L94 107"/><Label x={117} y={238}>Linse</Label><path className="diagram-line" d="M134 224 L113 176"/><Label x={211} y={45}>Netzhaut</Label><path className="diagram-line" d="M239 50 L252 98"/><Label x={273} y={165}>Sehnerv</Label>
 </>},
{id:'bio-ohr',subject:'Biologie',title:'Das Ohr',summary:'Schall versetzt das Trommelfell und die Gehörknöchelchen in Bewegung. In der Hörschnecke entstehen Nervenimpulse.',drawing:<>
 <path className="diagram-shape" d="M32 65 C4 65 9 166 41 172 C64 177 62 146 48 137 C38 130 40 95 56 94"/><path className="diagram-line" d="M53 119 L116 119 L124 107 M53 133 L116 133 L124 145"/><path className="diagram-accent" d="M126 101 L121 150"/><circle cx="145" cy="118" r="8" className="diagram-fill"/><circle cx="159" cy="126" r="7" className="diagram-fill"/><circle cx="172" cy="118" r="6" className="diagram-fill"/><path className="diagram-shape" d="M206 123 C206 99 240 96 249 118 C260 146 238 165 220 157 C208 152 212 135 225 135 C235 135 236 146 228 146"/><path className="diagram-line" d="M249 124 L296 124 M210 111 C199 83 213 68 228 82 C237 60 255 74 245 101"/>
 <Label x={10} y={207}>Ohrmuschel</Label><path className="diagram-line" d="M56 195 L40 170"/><Label x={65} y={76}>Gehörgang</Label><path className="diagram-line" d="M103 82 L92 117"/><Label x={89} y={231}>Trommelfell</Label><path className="diagram-line" d="M129 217 L124 151"/><Label x={128} y={54}>Gehörknöchelchen</Label><path className="diagram-line" d="M183 60 L160 115"/><Label x={196} y={200}>Hörschnecke</Label><path className="diagram-line" d="M235 188 L233 161"/><Label x={263} y={107}>Hörnerv</Label>
 </>},
{id:'bio-verdauung',subject:'Biologie',title:'Die Verdauung',summary:'Nahrung wird zerlegt. Der Dünndarm nimmt die meisten Nährstoffe auf; der Dickdarm entzieht dem Rest unter anderem Wasser.',drawing:<>
 <ellipse cx="128" cy="35" rx="14" ry="10" className="diagram-fill"/><path className="diagram-line wide" d="M128 46 L128 79"/><path className="diagram-shape" d="M128 78 C150 74 168 85 167 105 C165 124 148 126 134 117 L126 105"/><path className="diagram-line wide" d="M152 120 L152 132"/><rect x="99" y="128" width="109" height="104" rx="31" className="diagram-shape"/><path className="diagram-line" d="M120 149 C179 132 185 159 131 160 C105 161 105 176 180 176 C196 176 193 190 123 190 C109 190 110 207 182 207"/><path className="diagram-line wide" d="M154 232 L154 250"/>
 <Label x={13} y={39}>Mund</Label><path className="diagram-line" d="M58 35 L112 35"/><Label x={176} y={67}>Speiseröhre</Label><path className="diagram-line" d="M173 64 L131 61"/><Label x={191} y={106}>Magen</Label><path className="diagram-line" d="M187 102 L169 102"/><Label x={12} y={145}>Dickdarm</Label><path className="diagram-line" d="M82 141 L100 145"/><Label x={220} y={182}>Dünndarm</Label><path className="diagram-line" d="M216 178 L181 178"/><Label x={203} y={245}>Enddarm</Label><path className="diagram-line" d="M198 240 L156 240"/>
 </>},
{id:'bio-zelle',subject:'Biologie',title:'Die Pflanzenzelle',summary:'Die Zellmembran grenzt die Zelle ab, die Zellwand gibt Halt. Im Zellkern liegt die Erbinformation; Chloroplasten ermöglichen Fotosynthese.',drawing:<>
 <rect x="55" y="35" width="233" height="186" rx="27" className="diagram-shape"/><rect x="63" y="43" width="217" height="170" rx="21" className="diagram-line"/><ellipse cx="168" cy="135" rx="61" ry="48" className="diagram-accent"/><circle cx="100" cy="85" r="18" className="diagram-fill"/><ellipse cx="233" cy="73" rx="17" ry="9" className="diagram-fill"/><ellipse cx="102" cy="180" rx="17" ry="9" className="diagram-fill"/>
 <Label x={5} y={25}>Zellwand</Label><path className="diagram-line" d="M67 28 L73 37"/><Label x={5} y={253}>Zellmembran</Label><path className="diagram-line" d="M72 239 L72 211"/><Label x={6} y={94}>Zellkern</Label><path className="diagram-line" d="M70 91 L82 87"/><Label x={230} y={33}>Chloroplast</Label><path className="diagram-line" d="M268 37 L242 65"/><Label x={135} y={140}>Vakuole</Label><Label x={214} y={247}>Zellplasma</Label><path className="diagram-line" d="M253 234 L258 181"/>
 </>},
{id:'bio-nahrung',subject:'Biologie',title:'Nahrungskette',summary:'Pflanzen bauen Biomasse auf. Tiere nehmen Nahrung auf; Zersetzer bauen Reste ab. Pfeile zeigen, wer von wem Nahrung erhält.',drawing:<>
 <Box x={104} y={14} w={150}>Sonne: Energie</Box><Arrow x1={179} y1={53} x2={179} y2={76}/><Box x={104} y={78} w={150}>Gras · Pflanze</Box><Arrow x1={179} y1={116} x2={179} y2={135}/><Box x={104} y={137} w={150}>Hase · Pflanzenfresser</Box><Arrow x1={179} y1={175} x2={179} y2={194}/><Box x={104} y={196} w={150}>Fuchs · Fleischfresser</Box><Label x={65} y={263}>Zersetzer bauen tote Reste ab.</Label>
 </>},
{id:'geo-wasser',subject:'Geographie',title:'Der Wasserkreislauf',summary:'Wasser verdunstet, kondensiert in Wolken und fällt als Niederschlag. Über Flüsse und Grundwasser gelangt es zurück ins Meer.',drawing:<>
 <circle cx="65" cy="48" r="24" className="diagram-sun"/><path className="diagram-shape" d="M180 65 Q182 39 205 46 Q219 22 244 47 Q270 38 274 64 Q285 78 267 82 L189 82 Q173 79 180 65Z"/><path className="diagram-water" d="M10 222 Q35 215 60 222 T110 222 T160 222 L160 260 L10 260Z"/><path className="diagram-shape" d="M160 223 L250 135 L344 224Z"/><path className="diagram-water" d="M226 196 Q212 216 160 229 L160 240 Q225 230 239 202Z"/>
 <Arrow x1={78} y1={207} x2={78} y2={101}/><Arrow x1={258} y1={95} x2={258} y2={134}/><Arrow x1={200} y1={229} x2={153} y2={235}/><Label x={13} y={97}>Verdunstung</Label><Label x={165} y={29}>Kondensation</Label><Label x={264} y={120}>Regen</Label><Label x={12} y={251}>Meer</Label><Label x={218} y={252}>Fluss / Abfluss</Label>
 </>},
{id:'geo-koordinaten',subject:'Geographie',title:'Gradnetz der Erde',summary:'Breitengrade liegen parallel zum Äquator. Längengrade verbinden Nord- und Südpol; beide zusammen bestimmen eine Lage.',drawing:<>
 <circle cx="168" cy="135" r="91" className="diagram-shape"/><ellipse cx="168" cy="135" rx="37" ry="91" className="diagram-line"/><path className="diagram-line" d="M83 106 Q168 131 253 106 M77 135 L259 135 M83 164 Q168 140 253 164"/><path className="diagram-accent" d="M77 135 L259 135"/><circle cx="202" cy="106" r="5" className="diagram-fill"/>
 <Label x={144} y={25}>Nordpol</Label><Label x={145} y={254}>Südpol</Label><Label x={266} y={140}>Äquator</Label><path className="diagram-line" d="M262 136 L253 136"/><Label x={4} y={80}>Breitengrad</Label><path className="diagram-line" d="M82 77 L111 111"/><Label x={243} y={61}>Längengrad</Label><path className="diagram-line" d="M239 65 L198 83"/><Label x={243} y={190}>Ort</Label><path className="diagram-line" d="M240 183 L206 111"/>
 </>},
{id:'geo-klima',subject:'Geographie',title:'Klima und Wetter',summary:'Wetter beschreibt den Zustand der Atmosphäre an einem Ort zu einer bestimmten Zeit. Klima beschreibt typische Wetterverhältnisse über lange Zeiträume.',drawing:<>
 <Box x={10} y={25} w={155} h={50}>Wetter: heute</Box><Box x={190} y={25} w={155} h={50}>Klima: langjährig</Box><Label x={28} y={113}>Temperatur</Label><Label x={212} y={113}>Mittelwerte</Label><Label x={28} y={149}>Niederschlag</Label><Label x={212} y={149}>Jahreszeiten</Label><Label x={28} y={185}>Wind / Wolken</Label><Label x={212} y={185}>Schwankungen</Label><Arrow x1={165} y1={213} x2={199} y2={213}/><Label x={23} y={248}>Viele Wetterbeobachtungen ergeben Klimadaten.</Label>
 </>},
{id:'geo-wirtschaft',subject:'Geographie',title:'Wirtschaftssektoren',summary:'Rohstoffe werden gewonnen, verarbeitet und als Waren oder Dienstleistungen angeboten. Die Bereiche sind miteinander verflochten.',drawing:<>
 <Box x={87} y={14} w={180} h={47}>1 · Rohstoffe gewinnen</Box><Label x={108} y={82}>z. B. Landwirtschaft</Label><Arrow x1={178} y1={90} x2={178} y2={106}/><Box x={87} y={108} w={180} h={47}>2 · Waren herstellen</Box><Label x={124} y={176}>z. B. Bäckerei</Label><Arrow x1={178} y1={182} x2={178} y2={198}/><Box x={87} y={200} w={180} h={47}>3 · Dienstleistungen</Box><Label x={105} y={267}>z. B. Verkauf / Transport</Label>
 </>},
{id:'soc-landtag',subject:'Sozialkunde',title:'Landtag und Regierung',summary:'Wahlberechtigte wählen den Landtag. Der Landtag beschließt Landesgesetze, kontrolliert die Landesregierung und wählt die Ministerpräsidentin oder den Ministerpräsidenten.',drawing:<>
 <Box x={95} y={10} w={165}>Wahlberechtigte</Box><Arrow x1={178} y1={49} x2={178} y2={72}/><Label x={190} y={66}>wählen</Label><Box x={95} y={76} w={165}>Landtag</Box><Arrow x1={178} y1={116} x2={178} y2={144}/><Label x={192} y={137}>wählt</Label><Box x={57} y={148} w={242}>Ministerpräsident/in</Box><Arrow x1={178} y1={187} x2={178} y2={207}/><Label x={195} y={204}>bildet mit Minister/innen</Label><Box x={95} y={211} w={165}>Landesregierung</Box><Label x={12} y={269}>Landtag: Gesetze beschließen und Regierung kontrollieren</Label>
 </>},
{id:'soc-gewalten',subject:'Sozialkunde',title:'Gewaltenteilung',summary:'Die Staatsgewalt ist auf Gesetzgebung, Regierung und Gerichte verteilt. Sie kontrollieren sich gegenseitig und sind an das Recht gebunden.',drawing:<>
 <Box x={88} y={13} w={180}>Grundgesetz</Box><Arrow x1={178} y1={51} x2={178} y2={71}/><Box x={7} y={75} w={110} h={47}>Legislative</Box><Box x={123} y={75} w={110} h={47}>Exekutive</Box><Box x={239} y={75} w={110} h={47}>Judikative</Box><Label x={20} y={146}>Parlamente</Label><Label x={132} y={146}>Regierungen</Label><Label x={252} y={146}>Gerichte</Label><Label x={15} y={185}>beschließen</Label><Label x={135} y={185}>führen aus</Label><Label x={252} y={185}>sprechen</Label><Label x={23} y={204}>Gesetze</Label><Label x={252} y={204}>Recht</Label><Label x={32} y={254}>Aufteilung und Kontrolle begrenzen Macht.</Label>
 </>},
{id:'soc-wahlen',subject:'Sozialkunde',title:'Demokratische Wahl',summary:'Wahlen sind allgemein, unmittelbar, frei, gleich und geheim. Wer wahlberechtigt ist, hängt von der jeweiligen Wahl ab.',drawing:<>
 <Box x={75} y={13} w={205}>1 · Stimme abgeben</Box><Arrow x1={177} y1={52} x2={177} y2={71}/><Box x={75} y={74} w={205}>2 · Stimmen auszählen</Box><Arrow x1={177} y1={113} x2={177} y2={132}/><Box x={75} y={135} w={205}>3 · Sitze verteilen</Box><Arrow x1={177} y1={174} x2={177} y2={193}/><Box x={75} y={196} w={205}>4 · Parlament arbeitet</Box><Label x={25} y={262}>Einzelheiten regelt das jeweilige Wahlrecht.</Label>
 </>},
{id:'soc-sozialversicherung',subject:'Sozialkunde',title:'Sozialversicherung',summary:'Die fünf Zweige sichern unterschiedliche Lebensrisiken ab. Sie werden überwiegend durch Beiträge finanziert; Regeln und Ausnahmen unterscheiden sich.',drawing:<>
 <Box x={75} y={5} w={210}>Sozialversicherung</Box><path className="diagram-line" d="M180 43 L180 58 M79 58 L281 58 M79 58 L79 73 M180 58 L180 73 M281 58 L281 73"/>
 <Box x={8} y={75} w={108}>Krankheit</Box><Box x={124} y={75} w={108}>Pflege</Box><Box x={240} y={75} w={108}>Rente</Box>
 <Label x={25} y={139}>z. B. Arzt</Label><Label x={134} y={139}>Pflegebedarf</Label><Label x={259} y={139}>Alter</Label>
 <Box x={39} y={171} w={132}>Unfall</Box><Box x={189} y={171} w={132}>Arbeitslosigkeit</Box>
 <Label x={48} y={239}>z. B. bei Arbeit</Label><Label x={211} y={239}>ohne Arbeit</Label>
 </>},
{id:'bio-blutkreislauf',subject:'Biologie',title:'Der Blutkreislauf',summary:'Das Herz pumpt Blut zur Lunge und zum Körper. In der Lunge nimmt das Blut Sauerstoff auf; im Körper gibt es Sauerstoff ab.',drawing:<>
 <Box x={98} y={12} w={164}>Lunge</Box><Box x={98} y={113} w={164}>Herz</Box><Box x={98} y={217} w={164}>Körper</Box>
 <Arrow x1={120} y1={109} x2={120} y2={54}/><Arrow x1={235} y1={53} x2={235} y2={108}/><Arrow x1={120} y1={153} x2={120} y2={213}/><Arrow x1={235} y1={213} x2={235} y2={154}/>
 <Label x={9} y={78}>sauerstoffarm</Label><Label x={254} y={78}>sauerstoffreich</Label><Label x={7} y={194}>sauerstoffreich</Label><Label x={254} y={194}>sauerstoffarm</Label>
 </>},
{id:'bio-fotosynthese',subject:'Biologie',title:'Fotosynthese',summary:'Pflanzen bilden mit Licht aus Wasser und Kohlenstoffdioxid Traubenzucker. Dabei entsteht Sauerstoff.',drawing:<>
 <circle cx="59" cy="40" r="23" className="diagram-sun"/><Label x={27} y={84}>Licht</Label><Arrow x1={81} y1={59} x2={140} y2={102}/>
 <path className="diagram-line wide" d="M180 232 L180 114"/><path className="diagram-fill" d="M178 169 C120 164 112 121 130 116 C158 115 176 135 178 169Z M182 146 C226 140 241 106 224 98 C198 96 181 119 182 146Z"/>
 <Arrow x1={34} y1={178} x2={129} y2={178}/><Label x={3} y={165}>Wasser</Label><Arrow x1={321} y1={117} x2={230} y2={117}/><Label x={232} y={95}>Kohlenstoffdioxid</Label><Arrow x1={216} y1={185} x2={321} y2={185}/><Label x={241} y={172}>Sauerstoff</Label><Label x={121} y={258}>Traubenzucker entsteht</Label>
 </>},
{id:'geo-eu',subject:'Geographie',title:'Europäische Union',summary:'Die EU ist ein Zusammenschluss europäischer Staaten. Sie ermöglicht unter anderem Zusammenarbeit und einen gemeinsamen Binnenmarkt; nicht alle Staaten Europas gehören ihr an.',drawing:<>
 <Box x={78} y={12} w={205}>Mitgliedstaaten der EU</Box><Arrow x1={180} y1={51} x2={180} y2={71}/><Box x={78} y={74} w={205}>Zusammenarbeit</Box>
 <path className="diagram-line" d="M180 112 L180 133 M65 133 L295 133 M65 133 L65 151 M180 133 L180 151 M295 133 L295 151"/>
 <Box x={5} y={155} w={118} h={51}>Binnenmarkt</Box><Box x={128} y={155} w={104} h={51}>Recht</Box><Box x={237} y={155} w={118} h={51}>Projekte</Box>
 <Label x={19} y={239}>Die EU ist nicht dasselbe wie Europa.</Label>
 </>},
{id:'soc-grundrechte',subject:'Sozialkunde',title:'Grundrechte',summary:'Das Grundgesetz schützt grundlegende Rechte. Ihre Ausübung hat Grenzen, etwa dort, wo Rechte anderer oder Gesetze zu beachten sind.',drawing:<>
 <Box x={80} y={10} w={200}>Grundgesetz</Box><Arrow x1={180} y1={49} x2={180} y2={68}/><Box x={80} y={72} w={200}>Grundrechte</Box>
 <path className="diagram-line" d="M180 110 L180 126 M62 126 L298 126 M62 126 L62 145 M180 126 L180 145 M298 126 L298 145"/>
 <Box x={4} y={148} w={116} h={50}>Menschenwürde</Box><Box x={124} y={148} w={112} h={50}>Meinung</Box><Box x={240} y={148} w={116} h={50}>Gleichheit</Box>
 <Label x={21} y={248}>Schutz und Grenzen stehen im Grundgesetz.</Label>
 </>},
];

export function SubjectDiagram({diagram}:{diagram:Diagram}){return <svg className="subject-diagram" viewBox="0 0 360 280" role="img" aria-label={`${diagram.title}: ${diagram.summary}`}><defs><marker id="diagram-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="currentColor"/></marker></defs>{diagram.drawing}</svg>}
