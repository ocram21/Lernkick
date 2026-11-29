import {Component,type ReactNode} from 'react';
export class LoadBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<main><h1>Dieser Bereich konnte nicht geladen werden.</h1><p>Deine gespeicherten Daten bleiben erhalten. Verbinde dich bei Bedarf mit dem Internet und versuche es erneut.</p><button onClick={()=>location.reload()}>Erneut laden</button></main>:this.props.children;}
}
