import {designs,selectedDesign,type Design} from '../design/themes';
export function DesignPicker({settings,onChange}:{settings:{design?:Design;pink:boolean};onChange:(design:Design)=>void}){
 const selected=selectedDesign(settings);
 return <fieldset className="design-picker"><legend>Design auswählen</legend><div className="design-options">{designs.map(design=><label key={design.id} className="design-option" data-design-choice={design.id}><input type="radio" aria-label={design.name} name="design" value={design.id} checked={selected===design.id} onChange={()=>onChange(design.id)}/><span className="design-sample" aria-hidden="true"><i/><i/><i/></span><span className="design-option-copy"><strong>{design.name}</strong><small>{design.description}</small></span></label>)}</div></fieldset>;
}
