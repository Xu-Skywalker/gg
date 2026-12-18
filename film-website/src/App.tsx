import { useEffect, useState } from 'react';
import FilmGallery from './FilmGallery';
import './intro.css';
export default function App(){
 const [step,setStep]=useState(0),[opening,setOpening]=useState(false),[entered,setEntered]=useState(false);
 useEffect(()=>{document.body.style.overflow=entered?'':'hidden';return()=>{document.body.style.overflow=''}},[entered]);
 function next(){if(opening)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setEntered(true);return}if(step<2){setStep(step+1);return}setOpening(true);window.setTimeout(()=>setEntered(true),1500)}
 return <>{entered&&<FilmGallery/>}{!entered&&<main className={'paper-intro '+(opening?'opening':'')}><div className="paper-sheet"/><button key={step} type="button" className={'paper-button shake step-'+step} onClick={next} disabled={opening} aria-label="点击展开纸团"><img src="/paper.png" alt=""/></button><p className="paper-hint">点击展开 <span>{step+1} / 3</span></p></main>}</>
}
