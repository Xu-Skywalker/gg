import {useEffect,useRef,useState} from 'react';
import './transition.css';
const base=import.meta.env.BASE_URL;
export default function FilmTransition(){
 const section=useRef<HTMLElement>(null);
 const [progress,setProgress]=useState(0);
 useEffect(()=>{let frame=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const el=section.current;if(!el)return;const rect=el.getBoundingClientRect();setProgress(Math.max(0,Math.min(1,-rect.top/Math.max(1,el.offsetHeight-innerHeight))))})};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[]);
 return <section className="film-transition" ref={section} aria-label="从胶片到记忆卡的过渡"><div className="transition-sticky"><div className="transition-label">FROM FILM TO MEMORY</div>{[1,3,4].map((n,i)=>{const start=[[-34,-20],[-29,0],[-34,20]][i];const offset=Math.min(1,progress*1.5);const opacity=progress<.1?progress*10:progress>.72?(1-progress)/.28:1;return <div className="transition-photo" key={n} style={{left:`calc(50% + ${start[0]*(1-offset)}vw)`,top:`calc(50% + ${start[1]*(1-offset)}vh)`,opacity,transform:`translate(-50%,-50%) rotate(${(i-1)*12*(1-offset)}deg) scale(${1-offset*.55})`}}><img src={`${base}film/${n}.jpg`} alt=""/></div>})}<img className="transition-card" src={`${base}memories/card.png`} alt="" style={{opacity:Math.max(0,(progress-.48)/.3),transform:`translate(-50%,-50%) scale(${.75+Math.min(1,Math.max(0,(progress-.48)/.52))*.25})`}}/></div></section>
}
