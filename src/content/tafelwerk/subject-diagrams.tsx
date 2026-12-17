import type {ReactNode} from 'react';
import {extraSubjectDiagrams} from './subject-extra';

export type DiagramSubject = 'Biologie' | 'Geographie' | 'Sozialkunde';
type Diagram = {id:string;subject:DiagramSubject;title:string;summary:string; drawing:ReactNode;source?:string;items?:{name:string;capital:string}[]};
const Label=({x,y,children}:{x:number;y:number;children:ReactNode})=><text x={x} y={y}>{children}</text>;
const Box=({x,y,w=140,h=38,children}:{x:number;y:number;w?:number;h?:number;children:ReactNode})=><g><rect x={x} y={y} width={w} height={h} rx="7" className="diagram-box"/><text x={x+w/2} y={y+h/2+5} textAnchor="middle">{children}</text></g>;
const Arrow=({x1,y1,x2,y2}:{x1:number;y1:number;x2:number;y2:number})=><line x1={x1} y1={y1} x2={x2} y2={y2} className="diagram-arrow" markerEnd="url(#diagram-arrow)"/>;

const originalSubjectDiagrams:Diagram[]=[
{id:'bio-auge',subject:'Biologie',title:'Das Auge im Querschnitt',summary:'Die Hornhaut und die Linse brechen das Licht. Die Iris regelt den Lichteinfall. Die Netzhaut wandelt Licht in Signale um, die über den Sehnerv zum Gehirn gelangen.',drawing:<>
 {/* Querschnitt von der Hornhaut links bis zum Sehnerv rechts. */}
 <path className="anatomy-eye" d="M94 111 C112 63 165 51 203 59 C250 68 270 104 269 140 C269 181 241 212 198 220 C156 227 113 210 94 170 Q72 140 94 111Z"/>
 <path className="anatomy-retina" d="M176 68 C223 64 257 98 259 137 C262 178 234 209 189 211"/>
 <path className="anatomy-cornea" d="M94 111 Q63 140 94 170"/>
 <path className="anatomy-iris" d="M112 108 Q118 119 117 129 M117 151 Q118 163 112 173"/>
 <ellipse cx="135" cy="140" rx="13" ry="34" className="anatomy-lens"/>
 <path className="anatomy-nerve" d="M262 134 L286 127 L291 146 L262 153Z"/>
 <path className="anatomy-ray" d="M43 128 L92 128 L135 130 L251 140 M43 152 L92 152 L135 150 L251 140"/>
 <path className="anatomy-leader" d="M68 73 L86 73 L95 113 M68 205 L85 205 L114 141 M120 43 L120 92 L114 111 M160 36 L160 64 L137 109 M265 62 L245 62 L229 79 M293 114 L281 132 M198 247 L198 220 L206 180"/>
 <Label x={8} y={71}>Hornhaut</Label><Label x={12} y={211}>Pupille</Label><Label x={105} y={38}>Iris</Label><Label x={147} y={30}>Linse</Label><Label x={266} y={60}>Netzhaut</Label><Label x={289} y={110}>Sehnerv</Label><Label x={166} y={265}>Glaskörper</Label><Label x={19} y={117}>Licht</Label>
 </>},
{id:'bio-ohr',subject:'Biologie',title:'Das Ohr im Querschnitt',summary:'Schall gelangt durch den Gehörgang zum Trommelfell. Die Gehörknöchelchen übertragen seine Schwingungen auf das Innenohr; die Hörschnecke wandelt sie in Nervensignale um.',drawing:<>
 {/* Ohrmuschel, äußerer Gehörgang, Mittelohr und Innenohr. */}
 <path className="anatomy-ear" d="M59 72 C28 57 16 84 20 117 C22 135 30 147 36 155 C43 164 39 180 53 187 C65 193 75 183 73 170 C71 157 61 153 61 142 C60 130 72 122 73 108 C75 91 70 78 59 72Z"/>
 <path className="anatomy-detail" d="M54 85 C36 79 31 96 34 113 C35 128 47 127 48 140 C49 151 42 160 50 169 M49 104 C43 113 46 121 56 123"/>
 <path className="anatomy-canal" d="M63 119 C83 115 97 120 118 121 L120 143 C99 142 80 136 62 138Z"/>
 <path className="anatomy-eardrum" d="M120 114 L126 149"/>
 <path className="anatomy-bones" d="M126 124 Q133 112 138 119 L142 131 L151 127 L156 135 L164 130"/>
 <path className="anatomy-ear-inner" d="M166 130 C168 109 197 102 207 117 C218 132 210 151 194 155 C180 158 173 148 179 139 C184 132 194 134 194 141 C194 146 188 148 185 144"/>
 <path className="anatomy-detail" d="M177 111 C166 100 165 82 176 77 C184 74 190 81 190 91 M191 97 C188 82 200 71 209 78 C216 84 211 97 205 105 M206 109 C214 96 227 97 231 105 C235 113 225 122 211 123"/>
 <path className="anatomy-nerve-line" d="M210 130 C225 124 237 119 257 116 M210 137 C228 135 241 135 257 137"/>
 <path className="anatomy-leader" d="M44 54 L48 72 M88 73 L94 120 M127 204 L123 149 M177 34 L157 123 M236 196 L200 155 M292 102 L254 119 M235 55 L211 84"/>
 <Label x={10} y={49}>Ohrmuschel</Label><Label x={65} y={69}>Gehörgang</Label><Label x={95} y={222}>Trommelfell</Label><Label x={118} y={29}>Gehörknöchelchen</Label><Label x={214} y={50}>Bogengänge</Label><Label x={208} y={213}>Hörschnecke</Label><Label x={278} y={97}>Hörnerv</Label>
 <Label x={20} y={257}>Außenohr</Label><Label x={113} y={257}>Mittelohr</Label><Label x={216} y={257}>Innenohr</Label>
 </>},
{id:'bio-verdauung',subject:'Biologie',title:'Die Verdauungsorgane',summary:'Der Nahrungsweg führt vom Mund über die Speiseröhre in den Magen. Von dort gelangt der Speisebrei in den Dünndarm, danach in den Dickdarm und über den Enddarm zum After. Leber und Bauchspeicheldrüse geben Verdauungssäfte ab.',drawing:<>
 {/* Vorderansicht: Alle Abschnitte des Nahrungswegs berühren sich. */}
 <path className="anatomy-body" d="M151 62 Q118 68 108 88 Q98 107 102 160 L108 232 Q111 254 131 258 H229 Q248 253 251 232 L258 160 Q262 107 252 88 Q242 68 209 62Z"/>
 <path className="digest-head" d="M153 23 C155 7 166 4 180 4 C194 4 205 7 207 23 L205 45 C204 55 197 61 189 63 L189 70 H171 V63 C163 61 156 55 155 45Z"/>
 <path className="digest-face" d="M165 27 L169 27 M191 27 L195 27 M180 29 L178 36 L182 36"/>
 <path className="digest-mouth" d="M170 44 Q180 39 190 44 Q180 51 170 44Z"/>
 {/* Die Speiseröhre beginnt am Mund und mündet unmittelbar in den Magen. */}
 <path className="digest-esophagus" d="M180 48 L180 96"/>
 <path className="anatomy-liver" d="M113 108 Q123 88 157 91 Q174 92 178 106 Q164 115 147 119 L116 121 Q111 117 113 108Z"/>
 <path className="digest-stomach" d="M180 94 C183 103 191 105 201 101 C214 96 225 106 224 118 C223 132 210 138 196 137 C183 136 174 124 176 113 Q178 103 180 94Z"/>
 <path className="anatomy-pancreas" d="M163 140 Q184 132 212 140 Q190 148 165 147Z"/>
 {/* Dickdarm: vom Übergang links im Bild aufwärts, quer, abwärts und zum Enddarm. */}
 <path className="digest-colon" d="M129 216 L129 167 Q129 157 140 157 L220 157 Q230 157 230 168 L230 211 Q230 226 218 228 Q207 230 196 222 Q187 217 183 228 L183 246"/>
 {/* Dünndarm: vom Magenausgang bis zum Übergang in den Dickdarm. */}
 <path className="digest-small" d="M196 137 Q205 146 193 153 Q181 158 153 164 Q140 168 151 172 Q165 176 205 172 Q217 172 217 180 Q217 188 204 187 L152 184 Q140 184 142 192 Q144 198 157 198 L205 197 Q216 197 215 204 Q213 211 201 210 L152 208 Q137 207 129 216"/>
 <path className="digest-route" d="M180 54 L180 87 M197 143 L193 149 M144 214 L133 216 M129 202 L129 186 M161 157 L179 157 M230 184 L230 202 M183 231 L183 240" markerEnd="url(#digest-arrow)"/>
 <path className="anatomy-leader" d="M82 34 L146 34 L170 44 M260 76 L224 76 L184 80 M75 105 L114 105 M264 115 L224 115 M272 144 L211 141 M75 180 L125 180 M266 194 L216 194 M258 243 L188 240"/>
 <Label x={43} y={37}>Mund</Label><Label x={261} y={73}>Speiseröhre</Label><Label x={39} y={108}>Leber</Label><Label x={265} y={119}>Magen</Label><Label x={271} y={146}>Bauchspeichel-</Label><Label x={271} y={159}>drüse</Label><Label x={11} y={184}>Dickdarm</Label><Label x={266} y={197}>Dünndarm</Label><Label x={259} y={246}>Enddarm</Label>
 </>},
{id:'bio-zelle',subject:'Biologie',title:'Die Pflanzenzelle',summary:'Die feste Zellwand gibt Halt; die Zellmembran grenzt das Zellinnere ab. Der Zellkern enthält Erbinformation, Chloroplasten ermöglichen Fotosynthese und die große Vakuole speichert Zellsaft.',drawing:<>
 {/* Deutlich getrennte Zellwand, Zellmembran und Zellorganellen. */}
 <rect x="72" y="55" width="216" height="169" rx="24" className="plant-wall"/><rect x="81" y="64" width="198" height="151" rx="17" className="plant-membrane"/>
 <path className="plant-vacuole" d="M136 88 Q147 77 176 78 L228 79 Q257 80 258 104 L257 173 Q254 196 230 197 L164 198 Q138 197 134 179Z"/>
 <circle cx="111" cy="113" r="18" className="plant-nucleus"/><circle cx="108" cy="109" r="5" className="plant-detail"/>
 <ellipse cx="111" cy="171" rx="16" ry="8" className="plant-chloroplast"/><ellipse cx="190" cy="71" rx="16" ry="6" className="plant-chloroplast"/><ellipse cx="250" cy="204" rx="16" ry="6" className="plant-chloroplast"/>
 <path className="plant-grana" d="M101 168 L101 174 M107 166 L107 175 M114 166 L114 175 M120 168 L120 173 M180 69 L180 73 M187 67 L187 74 M194 67 L194 74 M201 69 L201 73"/>
 <path className="anatomy-leader" d="M69 34 L80 34 L85 56 M262 40 L278 40 L277 65 M69 113 L94 113 M73 187 L96 173 M170 246 L170 198 M270 244 L267 188"/>
 <Label x={8} y={30}>Zellwand</Label><Label x={265} y={34}>Zellmembran</Label><Label x={6} y={117}>Zellkern</Label><Label x={2} y={205}>Chloroplast</Label><Label x={143} y={265}>Vakuole</Label><Label x={256} y={261}>Zellplasma</Label>
 </>},
{id:'bio-menschenzelle',subject:'Biologie',title:'Die menschliche Zelle',summary:'Dieses vereinfachte Modell zeigt eine menschliche Körperzelle: Die Zellmembran grenzt sie ab, das Zellplasma füllt sie aus. Der Zellkern enthält die Erbinformation; Mitochondrien stellen Energie bereit. Anders als Pflanzenzellen haben menschliche Zellen keine Zellwand und keine Chloroplasten.',drawing:<>
 {/* Vereinfachtes Modell: Menschliche Körperzellen können je nach Aufgabe anders aussehen. */}
 <path className="human-cell" d="M73 135 C74 85 109 55 156 56 C180 49 213 57 231 66 C270 72 287 103 285 138 C289 171 268 205 232 214 C209 225 172 222 148 217 C106 218 74 190 73 153Z"/>
 <circle className="human-nucleus" cx="170" cy="134" r="39"/><circle className="human-nucleolus" cx="180" cy="130" r="10"/>
 <path className="human-mito" d="M105 102 C106 91 120 86 130 91 C139 96 138 107 130 113 C121 119 105 115 105 102Z M226 99 C229 90 243 89 250 96 C257 102 253 113 244 117 C235 120 223 113 226 99Z M199 192 C196 184 203 176 213 175 C223 174 230 181 227 189 C224 197 207 201 199 192Z"/>
 <path className="human-mito-folds" d="M111 99 L116 103 L121 99 L126 104 L131 100 M232 99 L237 103 L242 99 L247 104 M204 185 L209 189 L214 184 L220 188"/>
 <path className="human-reticulum" d="M122 143 Q106 147 115 154 Q123 160 135 154 M128 158 Q112 163 120 171 Q130 177 144 166 M205 150 Q224 147 224 155 Q222 162 210 163"/>
 <path className="anatomy-leader" d="M76 37 L90 37 L102 75 M271 43 L260 43 L225 91 M72 131 L130 131 M263 205 L239 205 L219 191"/>
 <Label x={8} y={33}>Zellmembran</Label><Label x={269} y={39}>Zellplasma</Label><Label x={7} y={135}>Zellkern</Label><Label x={246} y={223}>Mitochondrium</Label>
 </>},
{id:'bio-nahrung',subject:'Biologie',title:'Nahrungskette',summary:'Sonnenlicht liefert Energie. Pflanzen bauen daraus Biomasse auf; Tiere fressen Pflanzen oder andere Tiere. Zersetzer bauen tote Reste ab. Die Nahrungspfeile zeigen vom Futter zum Fresser.',drawing:<>
 <Box x={104} y={14} w={150}>Sonne: Energie</Box><Arrow x1={179} y1={53} x2={179} y2={76}/><Box x={104} y={78} w={150}>Gras · Pflanze</Box><Arrow x1={179} y1={116} x2={179} y2={135}/><Box x={104} y={137} w={150}>Hase · Pflanzenfresser</Box><Arrow x1={179} y1={175} x2={179} y2={194}/><Box x={104} y={196} w={150}>Fuchs · Fleischfresser</Box><Label x={65} y={263}>Zersetzer bauen tote Reste ab.</Label>
 </>},
{id:'geo-wasser',subject:'Geographie',title:'Der Wasserkreislauf',summary:'Sonnenwärme lässt Wasser verdunsten. Wasserdampf kondensiert in Wolken; Niederschlag fällt auf Land oder Meer. Wasser fließt oberirdisch und im Boden zurück ins Meer.',drawing:<>
 {/* Landschaft im Querschnitt mit oberirdischem und unterirdischem Rückfluss. */}
 <path className="water-sky" d="M1 1 H359 V279 H1Z"/>
 <circle cx="58" cy="46" r="20" className="diagram-sun"/><path className="water-sun-rays" d="M58 14 V8 M58 84 V78 M26 46 H20 M96 46 H90 M35 23 L30 18 M81 23 L86 18"/>
 <path className="water-cloud" d="M161 72 Q156 58 170 53 Q174 35 191 42 Q203 26 219 41 Q237 34 241 52 Q253 54 252 67 Q250 78 235 78 H177 Q165 78 161 72Z"/>
 <path className="water-ground" d="M132 202 L180 164 L216 130 L243 156 L258 147 L355 205 L355 279 H132Z"/>
 <path className="water-snow" d="M199 148 L216 130 L231 145 L224 143 L218 148 L211 143 L206 149Z"/>
 <path className="water-sea" d="M3 200 Q22 195 42 200 T82 200 T122 200 L140 201 V279 H3Z"/>
 <path className="water-river" d="M240 164 Q223 185 200 188 Q181 189 164 202 L137 207"/>
 <path className="water-rain" d="M191 85 L186 101 M206 85 L201 101 M221 85 L216 101 M236 85 L231 101"/>
 <path className="water-arrow" d="M69 186 Q58 155 68 117" markerEnd="url(#diagram-arrow)"/><path className="water-arrow" d="M92 186 Q102 145 91 117" markerEnd="url(#diagram-arrow)"/><path className="water-arrow" d="M295 190 L295 220" markerEnd="url(#diagram-arrow)"/><path className="water-arrow" d="M266 249 L171 249" markerEnd="url(#diagram-arrow)"/>
 <Label x={9} y={106}>Verdunstung</Label><Label x={155} y={24}>Kondensation</Label><Label x={255} y={104}>Niederschlag</Label><Label x={9} y={227}>Meer</Label><Label x={164} y={174}>Fluss</Label><Label x={267} y={235}>Versickerung</Label><Label x={165} y={269}>Grundwasser</Label>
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
{id:'soc-bundestag',subject:'Sozialkunde',title:'So entsteht der Bundestag',summary:'Bei der Bundestagswahl haben Wählerinnen und Wähler zwei Stimmen. Die Zweitstimme bestimmt im Wesentlichen die Sitzverteilung. Die Erststimme gilt einer Person im Wahlkreis; ein Wahlkreissieg allein garantiert nicht immer einen Sitz. Meist zählt eine Partei ab fünf Prozent der Zweitstimmen. Es gibt Ausnahmen, etwa für Parteien nationaler Minderheiten; bis zu einer Neuregelung auch bei drei Wahlkreissiegen.',drawing:<>
 <Box x={75} y={7} w={210}>Wahlberechtigte</Box>
 <path className="diagram-line" d="M180 45 V57 M80 57 H280 M80 57 V67 M280 57 V67"/>
 <Box x={7} y={70} w={160} h={50}>Erststimme</Box><Box x={193} y={70} w={160} h={50}>Zweitstimme</Box>
 <Label x={17} y={140}>Person im Wahlkreis</Label><Label x={200} y={140}>Landesliste einer Partei</Label>
 <Arrow x1={87} y1={150} x2={135} y2={184}/><Arrow x1={273} y1={150} x2={225} y2={184}/>
 <Box x={68} y={188} w={224} h={43}>Bundestag · 630 Sitze</Box>
 <Label x={43} y={254}>Zweitstimmen bestimmen die Sitzverteilung.</Label>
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

export const subjectDiagrams:Diagram[]=[...originalSubjectDiagrams,...extraSubjectDiagrams];
export function SubjectDiagram({diagram}:{diagram:Diagram}){return <svg className="subject-diagram" viewBox="0 0 360 280" role="img" aria-label={`${diagram.title}: ${diagram.summary}`}><defs><marker id="digest-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#fffaf0"/></marker><marker id="diagram-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="currentColor"/></marker></defs>{diagram.drawing}</svg>}
