'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {projects} from '@/lib/data';
import {Globe,Magnetic} from './Chrome';

type P=typeof projects[number]&{img?:string;url?:string};
const ALL=projects as P[];
const MAIN=['kora-systems','nexus-flow-ai','otica-visao-prime','spine-fisio','helpdesk-arias','redes-infra']
  .map(s=>ALL.find(p=>p.slug===s)!).filter(Boolean);

export function Hero(){
  const track=useRef<HTMLDivElement>(null);
  useEffect(()=>{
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
    <img className="heroPhoto" src="/neyker-rua.webp" alt="Neyker Arias"/>
    <div className="heroLoc"><span>Localizado<br/>em Manaus, Brasil</span><Globe/></div>
    <div className="heroRole"><span className="arrow">↘</span>Analista de Suporte de TI &amp; Desenvolvedor</div>
    <div className="heroName"><div className="track" ref={track}>
      <h1>Neyker Arias — Neyker Arias —&nbsp;</h1><h1 aria-hidden="true">Neyker Arias — Neyker Arias —&nbsp;</h1>
    </div></div>
  </section>;
}

export function AboutShort(){
  return <section className="aboutShort">
    <p className="big fadeUp">Suporte, redes e software com julgamento humano. Construo produtos digitais que funcionam na operação real — do diagnóstico de rede ao site multipáginas com animação e 3D.</p>
    <div className="side fadeUp">
      <p>Analista de suporte de TI desde 2022 e fundador da ARIAS Tecnologia. Formação Cisco Networking Academy, técnico em informática no SENAC e o caminho rumo a engenheiro de redes, software e white hat.</p>
    </div>
    <Magnetic><Link className="btn dark circle" href="/sobre">Sobre mim</Link></Magnetic>
  </section>;
}

export function Works(){
  const [active,setActive]=useState<P|null>(null);
  const float=useRef<HTMLDivElement>(null),cursor=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(matchMedia('(hover:none)').matches)return;
    let tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0;
    const move=(e:MouseEvent)=>{tx=e.clientX;ty=e.clientY};
    const loop=()=>{x+=(tx-x)*.11;y+=(ty-y)*.11;
      if(float.current){float.current.style.left=x+'px';float.current.style.top=y+'px'}
      if(cursor.current){cursor.current.style.left=tx+'px';cursor.current.style.top=ty+'px'}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);
    addEventListener('mousemove',move);
    return ()=>{cancelAnimationFrame(raf);removeEventListener('mousemove',move)};
  },[]);
  return <section className="works">
    <span className="label">Trabalhos recentes</span>
    <div onMouseLeave={()=>setActive(null)}>
      {MAIN.map(p=><Link key={p.slug} href={`/projetos/${p.slug}`} className="workRow fadeUp" onMouseEnter={()=>setActive(p)}>
        {p.img&&<img className="thumb" src={p.img} alt={p.title}/>}
        <h3>{p.title}</h3>
        <span className="cat">{p.cat}<br/>{p.tags.join(' & ')}</span>
      </Link>)}
    </div>
    <div ref={float} className={`previewFloat ${active?'on':''}`} style={{background:active?.color||'#1C1D20'}}>
      {active&&(active.img?<img src={active.img} alt=""/>:<span className="coverTitle">{active.title}</span>)}
    </div>
    <div ref={cursor} className={`cursorVer ${active?'on':''}`}>Ver</div>
    <div className="moreWorks">
      <Magnetic><Link className="btn" href="/projetos">Mais trabalhos<sup>{ALL.length}</sup></Link></Magnetic>
    </div>
  </section>;
}
