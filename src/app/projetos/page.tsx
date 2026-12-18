'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {projects} from '@/lib/data';
import {Lines} from '@/components/Chrome';
type P=typeof projects[number]&{img?:string;url?:string};
const ALL=projects as P[];
const CATS=['Todos','Sites & Produto','Sistemas','Redes & Segurança','Modelos'];
const LOCAL:Record<string,string>={'Sites & Produto':'Manaus / Remoto','Sistemas':'Manaus','Redes & Segurança':'Manaus','Modelos':'Demonstração'};
export default function Page(){
  const [cat,setCat]=useState('Todos');
  const [view,setView]=useState<'lista'|'grade'>('lista');
  const [active,setActive]=useState<P|null>(null);
  const float=useRef<HTMLDivElement>(null),cursor=useRef<HTMLDivElement>(null);
  const list=ALL.filter(p=>cat==='Todos'||p.cat===cat);
  useEffect(()=>{
    if(matchMedia('(hover:none)').matches)return;
    let tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0;
    const move=(e:MouseEvent)=>{tx=e.clientX;ty=e.clientY};
    const loop=()=>{x+=(tx-x)*.11;y+=(ty-y)*.11;
      if(float.current){float.current.style.left=x+'px';float.current.style.top=y+'px'}
      if(cursor.current){cursor.current.style.left=tx+'px';cursor.current.style.top=ty+'px'}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);addEventListener('mousemove',move);
    return ()=>{cancelAnimationFrame(raf);removeEventListener('mousemove',move)};
  },[]);
  return <section className="pageTop">
    <h1><Lines lines={['Projetos &']}/><span className="rl"><span style={{transitionDelay:'.09s'}}>operações<sup>{ALL.length}</sup></span></span></h1>
    <div className="filters">
      {CATS.map(c=><button key={c} className={c===cat?'on':''} onClick={()=>setCat(c)}>{c}</button>)}
      <div className="viewToggle">
        <button aria-label="Vista em lista" className={view==='lista'?'on':''} onClick={()=>setView('lista')}>☰</button>
        <button aria-label="Vista em grade" className={view==='grade'?'on':''} onClick={()=>setView('grade')}>▦</button>
      </div>
    </div>
    {view==='lista'
      ? <div onMouseLeave={()=>setActive(null)}>
          <div className="tableHead"><span className="label">Cliente / Projeto</span><span className="label">Local</span><span className="label">Serviços</span><span className="label">Ano</span></div>
          {list.map(p=><Link key={p.slug} href={`/projetos/${p.slug}`} className="tableRow" onMouseEnter={()=>setActive(p)}>
            <h3>{p.title}</h3><span>{LOCAL[p.cat]}</span><span>{p.tags.join(' & ')}</span><span>{p.year}</span>
          </Link>)}
        </div>
      : <div className="gridTiles">
          {list.map(p=><Link key={p.slug} href={`/projetos/${p.slug}`} className="tile fadeUp">
            <div className="tileMedia" style={{background:p.color}}>
              {p.img?<img src={p.img} alt={p.title}/>:<span className="coverTitle">{p.title}</span>}
            </div>
            <h3>{p.title}</h3>
            <div className="tileMeta"><span>{p.tags.join(' & ')}</span><span>{p.year}</span></div>
          </Link>)}
        </div>}
    <div ref={float} className={`previewFloat ${active&&view==='lista'?'on':''}`} style={{background:active?.color||'#1C1D20'}}>
      {active&&(active.img?<img src={active.img} alt=""/>:<span className="coverTitle">{active.title}</span>)}
    </div>
    <div ref={cursor} className={`cursorVer ${active&&view==='lista'?'on':''}`}>Ver</div>
    <div style={{height:150}}/>
  </section>;
}
