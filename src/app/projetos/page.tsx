'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {projects} from '@/lib/data';
import {Lines} from '@/components/Chrome';
type P=typeof projects[number]&{img?:string;url?:string};
const ALL=projects as P[];
const CATS=['All','Websites & Product','Systems','Networks & Security','Models'];
const LOCAL:Record<string,string>={'Websites & Product':'Brazil / Remote','Systems':'Brazil','Networks & Security':'Brazil','Models':'Concept'};
export default function Page(){
  const [cat,setCat]=useState('All');
  const [view,setView]=useState<'lista'|'grade'>('lista');
  const [active,setActive]=useState<P|null>(null);
  const float=useRef<HTMLDivElement>(null),cursor=useRef<HTMLDivElement>(null);
  const list=ALL.filter(p=>cat==='All'||p.cat===cat);
  useEffect(()=>{
    if(matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0;
    const move=(e:MouseEvent)=>{tx=e.clientX;ty=e.clientY};
    const loop=()=>{x+=(tx-x)*.11;y+=(ty-y)*.11;
      if(float.current){float.current.style.left=Math.min(Math.max(x,270),innerWidth-270)+'px';float.current.style.top=Math.min(Math.max(y,205),innerHeight-205)+'px'}
      if(cursor.current){cursor.current.style.left=tx+'px';cursor.current.style.top=ty+'px'}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);addEventListener('mousemove',move);
    return ()=>{cancelAnimationFrame(raf);removeEventListener('mousemove',move)};
  },[]);
  return <section className="pageTop">
    <h1><Lines lines={['Work &']}/><span className="rl"><span style={{transitionDelay:'.09s'}}>operations<sup>{ALL.length}</sup></span></span></h1>
    <div className="filters">
      {CATS.map(c=><button key={c} aria-pressed={c===cat} className={c===cat?'on':''} onClick={()=>setCat(c)}>{c}</button>)}
      <div className="viewToggle">
        <button aria-pressed={view==='lista'} aria-label="List view" className={view==='lista'?'on':''} onClick={()=>setView('lista')}>☰</button>
        <button aria-pressed={view==='grade'} aria-label="Grid view" className={view==='grade'?'on':''} onClick={()=>setView('grade')}>▦</button>
      </div>
    </div>
    {view==='lista'
      ? <div onMouseLeave={()=>setActive(null)}>
          <div className="tableHead"><span className="label">Client / Project</span><span className="label">Location</span><span className="label">Services</span><span className="label">Year</span></div>
          {list.map(p=>{const inner=<><h3>{p.title}</h3><span>{LOCAL[p.cat]}</span><span>{p.tags.join(' & ')}</span><span>{p.year}</span></>;
            return p.url
              ? <a key={p.slug} href={p.url} target="_blank" rel="noreferrer" className="tableRow" onMouseEnter={()=>setActive(p)}>{inner}</a>
              : <Link key={p.slug} href={`/projetos/${p.slug}`} className="tableRow" onMouseEnter={()=>setActive(p)}>{inner}</Link>})}
        </div>
      : <div className="gridTiles">
          {list.map(p=>{const inner=<>
            <div className="tileMedia" style={{background:p.color}}>
              {p.img?<img src={p.img} alt="" loading="lazy" decoding="async"/>:<span className="coverTitle">{p.title}</span>}
            </div>
            <h3>{p.title}</h3>
            <div className="tileMeta"><span>{p.tags.join(' & ')}</span><span>{p.year}</span></div>
          </>;return p.url
            ? <a key={p.slug} href={p.url} target="_blank" rel="noreferrer" className="tile fadeUp">{inner}</a>
            : <Link key={p.slug} href={`/projetos/${p.slug}`} className="tile fadeUp">{inner}</Link>})}
        </div>}
    <div ref={float} className={`previewFloat ${active&&view==='lista'?'on':''}`} style={{background:active?.color||'#1C1D20'}}>
      {active&&(active.img?<img src={active.img} alt="" loading="lazy" decoding="async"/>:<span className="coverTitle">{active.title}</span>)}
    </div>
    <div ref={cursor} className={`cursorVer ${active&&view==='lista'?'on':''}`}>View</div>
    <div style={{height:150}}/>
  </section>;
}
