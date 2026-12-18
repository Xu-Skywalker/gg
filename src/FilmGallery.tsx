import { useEffect, useRef, useState } from 'react';
import './film.css';
const photos = Array.from({ length: 5 }, (_, i) => `/film/${i + 1}.jpg`);
export default function FilmGallery() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [armed, setArmed] = useState(false);
  const [point, setPoint] = useState({x: 50, y: 50});
  useEffect(() => {
    let frame = 0;
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const el = section.current; if (!el) return; const rect = el.getBoundingClientRect(); const distance = Math.max(1, el.offsetHeight - innerHeight); setProgress(Math.min(1, Math.max(0, -rect.top / distance))); }); };
    update(); window.addEventListener('scroll', update, {passive:true}); window.addEventListener('resize', update);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setArmed(false); }; window.addEventListener('keydown',onKey);
    return () => {cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); window.removeEventListener('keydown', onKey);};
  }, []);
  function move(e: React.PointerEvent<HTMLButtonElement>, index: number) { if (!armed) return; const box=e.currentTarget.getBoundingClientRect(); setActive(index); setPoint({x:Math.max(0,Math.min(100,(e.clientX-box.left)/box.width*100)),y:Math.max(0,Math.min(100,(e.clientY-box.top)/box.height*100))}); setZoom(true); }
  return <section className="film-section" ref={section}><div className="film-sticky"><div className="film-header"><span>02 / FILM MEMORIES</span><span>SCROLL TO UNROLL →</span></div><div className="film-track"><div className="film-can"><span>35mm FILM</span><strong>200</strong><small>COLOR PRINTS<br/>36 EXP.</small></div><div className="film-reveal" style={{clipPath:`inset(0 ${100-progress*100}% 0 0)`}}><div className="film-strip">{photos.map((src,i)=><button type="button" className={'film-frame '+(active===i?'selected':'')} key={src} onPointerMove={e=>move(e,i)} onClick={e=>{setActive(i);setZoom(true);const box=e.currentTarget.getBoundingClientRect();setPoint({x:(e.clientX-box.left)/box.width*100,y:(e.clientY-box.top)/box.height*100})}} aria-label={`查看照片 ${i+1}`}><img src={src} alt={`胶片照片 ${i+1}`} /><span>{String(i+1).padStart(2,'0')}</span></button>)}</div></div></div><div className="film-content"><div className="film-instructions"><div className="film-kicker">A CLOSER LOOK / 细看时光</div><h2>每一格，<br/><em>都有故事。</em></h2><p>点击放大镜，然后将它移到胶片照片上。<br/>也可以直接点击照片查看。</p><button className={'lens-button '+(armed?'armed':'')} onClick={()=>setArmed(!armed)} aria-pressed={armed}><span className="lens-icon"/> {armed?'放下放大镜 · ESC':'拿起放大镜'}</button></div><div className="film-preview"><div className={'preview-image '+(zoom?'zoomed':'')} style={{backgroundImage:`url(${photos[active]})`,backgroundPosition:`${point.x}% ${point.y}%`}} role="img" aria-label={`照片 ${active+1} ${zoom?'局部放大':'完整画面'}`}/><div className="preview-caption"><span>FRAME / {String(active+1).padStart(2,'0')} — 05</span><button onClick={()=>setZoom(!zoom)}>{zoom?'查看完整照片':'放大照片'} ↗</button></div></div></div></div></section>;
}
