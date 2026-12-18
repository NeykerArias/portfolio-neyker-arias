'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {useEffect,useRef,useState} from 'react';import Lenis from 'lenis';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
export function Logo(){return <svg viewBox="0 0 512 512" className="logoSvg" aria-label="ARIAS"><defs><linearGradient id="lg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#2563EB"/><stop offset=".55" stopColor="#29B6FF"/><stop offset="1" stopColor="#67E8F9"/></linearGradient></defs><ellipse cx="256" cy="278" rx="178" ry="72" fill="none" stroke="url(#lg)" strokeWidth="10" transform="rotate(-18 256 278)"/><path d="M256 92 L392 408 H338 L256 204 L174 408 H120 Z" fill="url(#lg)"/><path d="M188 330 H324 L306 286 H206 Z" fill="url(#lg)"/><g stroke="#67E8F9" strokeWidth="8"><path d="M256 108 L188 286 L256 330 L324 286 Z" fill="none"/><path d="M188 286 H324"/></g><g fill="#A5F3FC"><circle cx="256" cy="108" r="20"/><circle cx="188" cy="286" r="16"/><circle cx="324" cy="286" r="16"/><circle cx="256" cy="330" r="17"/></g></svg>}
export default function Chrome({children}:{children:React.ReactNode}){
 const path=usePathname(),router=useRouter(),[menu,setMenu]=useState(false),curtain=useRef<HTMLDivElement>(null);
 useEffect(()=>{const lenis=new Lenis({lerp:.09});const raf=(t:number)=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);
  gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.fromTo(el,{y:44,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
  return ()=>lenis.destroy()},[path]);
 const go=(e:any,href:string)=>{if(href===path)return;e.preventDefault();setMenu(false);const c=curtain.current;if(!c||matchMedia('(prefers-reduced-motion: reduce)').matches){router.push(href);return}c.classList.add('active');setTimeout(()=>router.push(href),620);setTimeout(()=>c.classList.remove('active'),1250)};
 const links=[['/','Início'],['/projetos','Projetos'],['/sobre','Sobre'],['/abordagem','Abordagem']];
 return <><div className="gridLines"/><div ref={curtain} className="curtain">{Array.from({length:9}).map((_,i)=><span key={i} style={{transitionDelay:`${i*45}ms`}}/>)}<div className="curtainLogo"><Logo/></div></div>
 <header><Link href="/" onClick={e=>go(e,'/')} className="brand"><Logo/><b>NEY­KER ARIAS</b></Link>
 <nav className="navBox">{links.map(([h,l])=><Link key={h} href={h} onClick={e=>go(e,h)} className={path===h?'active':''}>{l}</Link>)}</nav>
 <Link href="/contato" onClick={e=>go(e,'/contato')} className="cta">Vamos conversar ↗</Link>
 <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?'×':'☰'}</button></header>
 {menu&&<div className="mobileMenu">{[...links,['/contato','Contato']].map(([h,l])=><Link key={h} href={h} onClick={e=>go(e,h)}>{l}</Link>)}</div>}
 <aside className="rail left"><a href="https://github.com/NeykerArias" target="_blank">GH</a><a href="https://www.linkedin.com/in/neyker-arias-9a956b207/" target="_blank">IN</a><a href="https://www.instagram.com/arias.tecnologia/" target="_blank">IG</a><span>PT</span></aside>
 <aside className="rail right">ARIAS TECNOLOGIA — MANAUS · BRASIL</aside>
 <main>{children}</main>
 <footer><div className="wrap"><p className="eyebrow">TEM UM PROJETO EM MENTE?</p><h2>Vamos construir<br/><em>o próximo nível.</em><span className="bigArrow">↗</span></h2><a className="mail" href="mailto:ariastecnologias@gmail.com">ariastecnologias@gmail.com</a><div className="wordmark">ARIAS</div><div className="footLine"><span>© 2026 Neyker Arias</span><span>GitHub · LinkedIn · Instagram</span><span><Link href="/legal">Legal</Link> · Manaus, AM</span></div></div></footer></>}
