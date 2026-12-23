'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {projects} from '@/lib/data';
import {Globe,Magnetic} from './Chrome';

type P=typeof projects[number]&{img?:string;url?:string};
const ALL=projects as P[];
const MAIN=['aura-ecommerce','kora-systems','nexus-flow-ai','otica-visao-prime','spine-fisio','helpdesk-arias','redes-infra','cftv-seguranca']
  .map(s=>ALL.find(p=>p.slug===s)!).filter(Boolean);

export function Hero(){
  const track=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let x=0,vel=1.2,raf=0,lastY=scrollY;
    const loop=()=>{
      const dy=scrollY-lastY;lastY=scrollY;
      vel+= (1.2+Math.min(Math.abs(dy)*.35,14)-vel)*.06;
      x-=vel;
      const w=track.current?track.current.scrollWidth/2:1;
      if(-x>=w)x+=w;
      if(track.current)track.current.style.transform=`translateX(${x}px)`;
      raf=requestAnimationFrame(loop);
    };
    raf=requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(raf);
  },[]);
  return <section className="hero">
    <picture><source type="image/webp" srcSet="/neyker-rua-768.webp?v=3 768w, /neyker-rua-1200.webp?v=3 1200w, /neyker-rua.webp?v=3 2048w" sizes="(max-width: 768px) 100vw, (max-width: 1452px) 62vw, 900px"/><img className="heroPhoto" src="/neyker-rua-1200.webp?v=3" srcSet="/neyker-rua-768.webp?v=3 768w, /neyker-rua-1200.webp?v=3 1200w, /neyker-rua.webp?v=3 2048w" sizes="(max-width: 768px) 100vw, (max-width: 1452px) 62vw, 900px" alt="Neyker Arias" fetchPriority="high" decoding="async"/></picture>
    <div className="heroLoc"><span>Located<br/>in Brazil</span><Globe/></div>
    <div className="heroRole"><span className="arrow">↘</span>IT Support Analyst &amp; Software Developer</div>
    <div className="heroName"><div className="track" ref={track}>
      <h1>Neyker Arias — Neyker Arias —&nbsp;</h1><h1 aria-hidden="true">Neyker Arias — Neyker Arias —&nbsp;</h1>
    </div></div>
  </section>;
}

export function AboutShort(){
  return <section className="aboutShort">
    <p className="big fadeUp">Support, networks and software with human judgment. I build digital products that work in real operations — from network diagnostics to multi-page websites with motion and 3D.</p>
    <div className="side fadeUp">
      <p>IT support analyst since 2022 and founder of ARIAS Tecnologia. Cisco Networking Academy training, an IT technician program at SENAC, and a clear path toward network engineering, software and white-hat security.</p>
    </div>
    <Magnetic><Link className="btn dark circle" href="/sobre">About me</Link></Magnetic>
  </section>;
}

export function Works(){
  const [active,setActive]=useState<P|null>(null);
  const float=useRef<HTMLDivElement>(null),cursor=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0;
    const move=(e:MouseEvent)=>{tx=e.clientX;ty=e.clientY};
    const loop=()=>{x+=(tx-x)*.11;y+=(ty-y)*.11;
      if(float.current){float.current.style.left=Math.min(Math.max(x,270),innerWidth-270)+'px';float.current.style.top=Math.min(Math.max(y,205),innerHeight-205)+'px'}
      if(cursor.current){cursor.current.style.left=tx+'px';cursor.current.style.top=ty+'px'}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);
    addEventListener('mousemove',move);
    return ()=>{cancelAnimationFrame(raf);removeEventListener('mousemove',move)};
  },[]);
  return <section className="works">
    <span className="label">Recent work</span>
    <div onMouseLeave={()=>setActive(null)}>
      {MAIN.map(p=>{const inner=<>
        {p.img&&<img className="thumb" src={p.img} alt="" loading="lazy" decoding="async"/>}
        <h3>{p.title}</h3>
        <span className="cat">{p.cat}<br/>{p.tags.join(' & ')}</span>
      </>;return p.url
        ? <a key={p.slug} href={p.url} target="_blank" rel="noreferrer" className="workRow fadeUp" onMouseEnter={()=>setActive(p)}>{inner}</a>
        : <Link key={p.slug} href={`/projetos/${p.slug}`} className="workRow fadeUp" onMouseEnter={()=>setActive(p)}>{inner}</Link>})}
    </div>
    <div ref={float} className={`previewFloat ${active?'on':''}`} style={{background:active?.color||'#1C1D20'}}>
      {active&&(active.img?<img src={active.img} alt="" loading="lazy" decoding="async"/>:<span className="coverTitle">{active.title}</span>)}
    </div>
    <div ref={cursor} className={`cursorVer ${active?'on':''}`}>View</div>
    <div className="moreWorks">
      <Magnetic><Link className="btn" href="/projetos">More work<sup>{ALL.length}</sup></Link></Magnetic>
    </div>
  </section>;
}
