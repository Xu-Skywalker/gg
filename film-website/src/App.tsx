import { useEffect, useState } from 'react';
import FilmGallery from './FilmGallery';
import MemoryCard from './MemoryCard';
import './intro.css';
function paperSound(){
 try {
  const audio = new AudioContext();
  const length = Math.floor(audio.sampleRate * 0.32);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for(let i=0;i<length;i++){const t=i/audio.sampleRate; const envelope=Math.exp(-t*11)*(0.45+0.55*Math.abs(Math.sin(t*47))); samples[i]=(Math.random()*2-1)*envelope;}
  const source=audio.createBufferSource(); source.buffer=buffer;
  const filter=audio.createBiquadFilter(); filter.type='bandpass'; filter.frequency.value=2800; filter.Q.value=0.65;
  const volume=audio.createGain(); volume.gain.value=0.16;
  source.connect(filter); filter.connect(volume); volume.connect(audio.destination); source.onended=()=>{void audio.close()}; source.start();
 } catch { /* Audio is optional when unavailable. */ }
}
export default function App(){
 const [step,setStep]=useState(0),[opening,setOpening]=useState(false),[entered,setEntered]=useState(false);
 useEffect(()=>{document.body.style.overflow=entered?'':'hidden';return()=>{document.body.style.overflow=''}},[entered]);
 function next(){if(opening)return;paperSound();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setEntered(true);return}if(step<2){setStep(step+1);return}setOpening(true);window.setTimeout(()=>setEntered(true),1500)}
 return <>{entered&&<><FilmGallery/><MemoryCard/></>}{!entered&&<main className={'paper-intro '+(opening?'opening':'')}><div className="paper-sheet"/><button key={step} type="button" className={'paper-button shake step-'+step} onClick={next} disabled={opening} aria-label="点击展开纸团"><img src={`${import.meta.env.BASE_URL}paper.png`} alt=""/></button><p className="paper-hint">点击展开 <span>{step+1} / 3</span></p></main>}</>
}


