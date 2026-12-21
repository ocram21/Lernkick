import filenames from './subject-images.json' with {type:'json'};
// Zuordnung anhand der Überschriften und Bildinhalte der Originaltafeln.
const images=import.meta.glob('../../assets/tafeln/{geografie,sozialkunde}/*.jpg',{eager:true,query:'?url',import:'default'}) as Record<string,string>;
export const subjectImages=Object.fromEntries(Object.entries(filenames).map(([id,[folder,file]])=>[id,images[`../../assets/tafeln/${folder}/${file}`]]));
