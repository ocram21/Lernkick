import type {InteractiveDiagramData,DiagramPoint} from '../../components/InteractiveDiagram';
const asset=(url:string)=>url;
const cell=asset(new URL('../../assets/tafeln/pflanzenzelle.webp',import.meta.url).href);
const human=asset(new URL('../../assets/tafeln/menschenzelle.webp',import.meta.url).href);
const chain=asset(new URL('../../assets/tafeln/nahrungskette.webp',import.meta.url).href);
const lungs=asset(new URL('../../assets/tafeln/atmung.webp',import.meta.url).href);
const bloodCircuit=asset(new URL('../../assets/tafeln/blutkreislauf.webp',import.meta.url).href);
const photosynthesis=asset(new URL('../../assets/tafeln/fotosynthese.webp',import.meta.url).href);
const cellEnergy=asset(new URL('../../assets/tafeln/zellatmung.webp',import.meta.url).href);
const foodWeb=asset(new URL('../../assets/tafeln/nahrungsnetz.webp',import.meta.url).href);
const muscle=asset(new URL('../../assets/tafeln/bewegung.webp',import.meta.url).href);
const compare=asset(new URL('../../assets/tafeln/zellvergleich.webp',import.meta.url).href);
const blood=asset(new URL('../../assets/tafeln/blut.webp',import.meta.url).href);
const reflex=asset(new URL('../../assets/tafeln/reflex.webp',import.meta.url).href);
const microscope=asset(new URL('../../assets/tafeln/mikroskop.webp',import.meta.url).href);
type Point=[string,string,[number,number],[number,number]];
const make=(id:string,title:string,image:string,points:Point[],flows?:InteractiveDiagramData['flows']):InteractiveDiagramData=>({id,title,image,subject:'Biologie',width:800,height:800,points:points.map(([key,name,target,marker]):DiagramPoint=>({id:key,name,target,marker})),flows});
export const additionalBiologyBoards:Record<string,InteractiveDiagramData>={
 'bio-zelle':make('bio-zelle','Die Pflanzenzelle',cell,[
  ['wand','Zellwand',[.50,.13],[.20,.07]],['membran','Zellmembran',[.5,.158],[.42,.07]],['plasma','Zellplasma',[.77,.62],[.92,.68]],['kern','Zellkern',[.80,.48],[.92,.40]],['vakuole','Zellsaftblase (Vakuole)',[.46,.52],[.55,.88]],['blattgruen','Blattgrünkörper (Chloroplast)',[.19,.28],[.08,.33]],['energie','Mitochondrium (Energie)',[.17,.75],[.08,.70]]]),
 'bio-menschenzelle':make('bio-menschenzelle','Die menschliche Zelle',human,[
  ['membran','Zellmembran',[.50,.055],[.25,.09]],['plasma','Zellplasma',[.53,.25],[.70,.09]],['kern','Zellkern',[.48,.5],[.83,.56]],['energie','Mitochondrium (Energie)',[.30,.24],[.08,.43]]]),
 'bio-nahrung':make('bio-nahrung','Nahrungskette',chain,[
  ['sonne','Sonne (Energie)',[.11,.38],[.08,.12]],['gras','Gras (Pflanze)',[.33,.40],[.32,.12]],['kaninchen','Kaninchen (Pflanzenfresser)',[.55,.40],[.57,.12]],['fuchs','Fuchs (Fleischfresser)',[.83,.39],[.88,.12]],['zersetzer','Zersetzer (z. B. Pilze)',[.49,.72],[.50,.91]]],[{path:'M 12 27 Q 20 20 30 27',color:'#a86d08'},{path:'M 35 27 Q 44 20 53 27'},{path:'M 58 27 Q 70 20 81 27'}]),
 'bio-atmung':make('bio-atmung','Atmung und Lunge',lungs,[
  ['nase','Nasenhöhle',[.27,.18],[.08,.09]],['mund','Mundhöhle',[.28,.25],[.52,.08]],['roehre','Luftröhre',[.35,.43],[.75,.22]],['bronchien','Bronchien',[.36,.60],[.65,.43]],['lunge','Lunge',[.23,.69],[.08,.63]],['blaeschen','Lungenbläschen',[.82,.79],[.92,.60]]]),
 'bio-blutkreislauf':make('bio-blutkreislauf','Der Blutkreislauf',bloodCircuit,[
  ['lunge','Lunge',[.50,.16],[.30,.09]],['herz','Herz',[.50,.45],[.70,.41]],['koerper','Körper',[.50,.80],[.70,.85]],['arm','Sauerstoffarmes Blut',[.28,.27],[.08,.40]],['reich','Sauerstoffreiches Blut',[.72,.27],[.92,.18]]],[{path:'M 42 39 C 29 39 29 18 36 18',color:'#326db2'},{path:'M 64 18 C 74 18 74 40 60 40',color:'#b13e42'},{path:'M 42 48 C 25 48 27 76 41 76',color:'#b13e42'},{path:'M 60 76 C 77 76 78 49 60 49',color:'#326db2'}]),
 'bio-fotosynthese':make('bio-fotosynthese','Fotosynthese',photosynthesis,[
  ['licht','Sonnenlicht',[.14,.15],[.08,.08]],['wasser','Wasser',[.12,.66],[.08,.52]],['kohlendioxid','Kohlenstoffdioxid aus der Luft',[.90,.32],[.92,.13]],['sauerstoff','Sauerstoff an die Luft',[.90,.55],[.92,.63]],['zucker','Traubenzucker in der Pflanze',[.50,.43],[.52,.88]]],[{path:'M 22 20 L 35 29',color:'#a86d08'},{path:'M 18 74 Q 28 82 40 82',color:'#326db2'},{path:'M 92 32 L 77 32'},{path:'M 76 55 L 92 55'}]),
 'bio-zellatmung':make('bio-zellatmung','Fotosynthese und Zellatmung',cellEnergy,[
  ['blatt','Blatt der Pflanze',[.25,.18],[.08,.08]],['chloroplast','Blattgrünkörper (Fotosynthese)',[.35,.23],[.55,.09]],['zelle','Körperzelle',[.74,.77],[.92,.88]],['mitochondrium','Mitochondrium (Zellatmung)',[.79,.57],[.92,.43]]],[{path:'M 43 43 Q 53 51 63 58',color:'#54764e'},{path:'M 61 66 Q 50 62 40 51',color:'#326db2'}]),
 'bio-nahrungsnetz':make('bio-nahrungsnetz','Das Nahrungsnetz',foodWeb,[
  ['gras','Gras (Pflanze)',[.50,.78],[.55,.92]],['kaninchen','Kaninchen',[.21,.53],[.08,.55]],['heuschrecke','Heuschrecke',[.81,.55],[.92,.60]],['vogel','Vogel',[.80,.21],[.92,.12]],['fuchs','Fuchs',[.25,.16],[.08,.08]],['pilz','Pilz (Zersetzer)',[.15,.84],[.08,.87]]],[{path:'M 44 66 Q 34 65 29 62'},{path:'M 64 68 Q 72 65 75 62'},{path:'M 80 46 L 80 34'},{path:'M 19 36 L 19 30'}]),
 'bio-bewegung':make('bio-bewegung','Muskeln und Gelenke',muscle,[
  ['beuger','Beugemuskel',[.37,.41],[.58,.16]],['strecker','Streckmuskel',[.17,.43],[.08,.31]],['oberarm','Oberarmknochen',[.26,.34],[.32,.08]],['unterarm','Unterarmknochen',[.67,.82],[.90,.90]],['gelenk','Ellbogengelenk',[.30,.80],[.08,.88]],['sehne','Sehne',[.43,.74],[.65,.65]]]),
 'bio-zellvergleich':make('bio-zellvergleich','Zellen im Vergleich',compare,[
  ['pflanze','Pflanzenzelle',[.25,.53],[.08,.08]],['mensch','Menschliche Zelle',[.75,.52],[.92,.08]],['wand','Zellwand',[.25,.17],[.34,.08]],['kern','Zellkern',[.75,.51],[.92,.48]],['chloroplast','Blattgrünkörper',[.12,.27],[.08,.48]],['vakuole','Zellsaftblase',[.25,.55],[.35,.88]]]),
 'bio-blut':make('bio-blut','Bestandteile des Blutes',blood,[
  ['rot','Rote Blutkörperchen',[.32,.40],[.08,.30]],['weiss','Weißes Blutkörperchen',[.59,.49],[.78,.23]],['plaettchen','Blutplättchen',[.41,.29],[.42,.09]],['plasma','Blutplasma (Flüssigkeit)',[.81,.61],[.92,.85]]]),
 'bio-reflex':make('bio-reflex','Reiz und Reflex',reflex,[
  ['waerme','Reiz: Wärme',[.51,.37],[.50,.10]],['haut','Haut an der Hand',[.43,.43],[.08,.40]],['nerven','Nerven leiten Signale',[.71,.37],[.92,.09]],['rueckenmark','Rückenmark',[.84,.49],[.92,.64]],['reaktion','Reaktion: Hand zurückziehen',[.31,.45],[.50,.90]]],[{path:'M 49 40 Q 60 30 72 36',color:'#b77818'},{path:'M 72 50 Q 53 60 37 50',color:'#326db2'}]),
 'bio-mikroskop':make('bio-mikroskop','Mit dem Mikroskop arbeiten',microscope,[
  ['okular','Okular (oben hineinschauen)',[.27,.09],[.08,.08]],['objektiv','Objektiv',[.40,.46],[.08,.37]],['praeparat','Präparat auf dem Glasträger',[.41,.57],[.30,.87]],['tisch','Objekttisch',[.57,.61],[.58,.87]],['licht','Lichtquelle',[.41,.75],[.08,.68]],['trieb','Schraube zum Scharfstellen',[.72,.62],[.92,.65]]])
};
