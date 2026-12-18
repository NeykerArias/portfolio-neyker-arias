'use client';import {useState} from 'react';import {projects} from '@/lib/data';import {ProjectCard} from '@/components/Home';
export default function Page(){const cats=['Todos','Sites & Produto','Sistemas','Redes & Segurança'];const [c,setC]=useState('Todos');const list=projects.filter(p=>c==='Todos'||p.cat===c);
return <section className="wrap pageTop"><p className="eyebrow">PROJETOS</p><h1 className="pageTitle">Projetos &<br/><em>operações.</em></h1>
<div className="filters">{cats.map(x=><button key={x} className={x===c?'on':''} onClick={()=>setC(x)}>{x}</button>)}<span>{list.length} projetos</span></div>
<div className="grid" key={c}>{list.map((p,i)=><ProjectCard key={p.slug} p={p} i={i}/>)}</div></section>}
