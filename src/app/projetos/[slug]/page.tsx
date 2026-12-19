import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '@/lib/data';
import {Magnetic} from '@/components/Chrome';
import Parallax from '@/components/Parallax';
type P=typeof projects[number]&{img?:string;url?:string;repo?:string};
const ALL=projects as P[];
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const pr=ALL.find(x=>x.slug===slug);return pr?{title:`${pr.title} — Neyker Arias`,description:pr.desc,alternates:{canonical:`/projetos/${slug}`},openGraph:{title:`${pr.title} — Neyker Arias`,description:pr.desc,url:`https://portfolio-neyker-arias.vercel.app/projetos/${slug}`,siteName:'Neyker Arias',type:'website',locale:'en_US',images:[pr.img||'/og-neyker.jpg?v=3']},twitter:{card:'summary_large_image',title:`${pr.title} — Neyker Arias`,description:pr.desc,images:[pr.img||'/og-neyker.jpg?v=3']}}:{}}
export function generateStaticParams(){return ALL.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const i=ALL.findIndex(p=>p.slug===slug);if(i<0)notFound();
  const p=ALL[i],next=ALL[(i+1)%ALL.length];
  return <>
    <section className="pageTop" style={{paddingBottom:0}}>
      <h1>{p.title}</h1>
      <div className="caseMeta">
        <div><span className="label">Category</span><b>{p.cat}</b></div>
        <div><span className="label">Services</span><b>{p.tags.join(' & ')}</b></div>
        <div><span className="label">Year</span><b>{p.year}</b></div>
      </div>
    </section>
    <div className="caseHeroWrap">
      <div className="caseHero" style={{background:p.color}}>
        {p.img?<Parallax src={p.img} alt={p.title}/>:<span className="coverTitle">{p.title}</span>}
      </div>
      {p.url&&<span className="liveBtn"><Magnetic><a className="btn blue circle" href={p.url} target="_blank" rel="noreferrer">Live site ↗</a></Magnetic></span>}
    </div>
    <section className="caseBody">
      <span className="label">About the project</span>
      <div>
        <p>{p.desc}</p>
        {p.repo&&<p style={{marginTop:30}}><a href={p.repo} target="_blank" rel="noreferrer" style={{borderBottom:'1px solid currentColor'}}>View code on GitHub ↗</a></p>}
        {p.cat==='Models'&&<p style={{marginTop:30,opacity:.65}}>A concept model by ARIAS Tecnologia, built around a fictional company to showcase the structure, motion and visual standard that can be applied to your business.</p>}
      </div>
    </section>
    <Link href={`/projetos/${next.slug}`} className="nextProject">
      <span className="label" style={{color:'#fff'}}>Next project</span>
      <h2>{next.title}</h2>
      <div className="nextImg" style={{background:next.color}}>
        {next.img?<img loading="lazy" decoding="async" src={next.img} alt={next.title}/>:<span className="coverTitle">{next.title}</span>}
      </div>
    </Link>
  </>;
}
