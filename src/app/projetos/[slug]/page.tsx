import Link from 'next/link';import {notFound} from 'next/navigation';import {projects} from '@/lib/data';import {Logo} from '@/components/Chrome';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=projects.findIndex(p=>p.slug===slug);if(i<0)notFound();const p=projects[i],next=projects[(i+1)%projects.length];
return <section className="wrap pageTop"><Link href="/projetos" className="back">← Todos os projetos</Link><h1 className="pageTitle">{p.title}</h1>
<div className="caseGrid"><p className="lead">{p.desc}</p><dl><div><dt>Categoria</dt><dd>{p.cat}</dd></div><div><dt>Ano</dt><dd>{p.year}</dd></div><div><dt>Stack</dt><dd>{p.tags.join(' · ')}</dd></div></dl></div>
{p.url&&<a className="btn" href={p.url} target="_blank">Ver no ar ↗</a>}{p.repo&&<a className="btn ghost" href={p.repo} target="_blank">GitHub ↗</a>}
<div className="caseHero" style={{background:`radial-gradient(circle at 30% 20%,${p.color}66,transparent 55%),linear-gradient(135deg,#0B1220,#05070D)`}}><span className="cardLogo big"><Logo/></span></div>
<div className="caseGrid section"><div><p className="eyebrow">O DESAFIO</p><h2>Clareza antes<br/><em>da velocidade.</em></h2></div><p>Entender o processo real, desenhar a estrutura certa e entregar algo que a equipe consegue usar todos os dias — sem placeholder, sem efeito vazio e com verificação em desktop e celular antes de publicar.</p></div>
<div className="palette">{[p.color,'#29B6FF','#05070D','#F2F2F0'].map(c=><div key={c} style={{background:c}}><span>{c}</span></div>)}</div>
<Link href={`/projetos/${next.slug}`} className="nextProject"><span>Próximo projeto</span><h2>{next.title} ↗</h2></Link></section>}
