'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {useEffect,useRef,useState} from 'react';import Lenis from 'lenis';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
export function Logo(){return <img src="/logo-marca-crop.webp" alt="ARIAS" className="logoSvg brandImg"/>}
export default function Chrome({children}:{children:React.ReactNode}){
 const path=usePathname(),router=useRouter(),[menu,setMenu]=useState(false),curtain=useRef<HTMLDivElement>(null);
 useEffect(()=>{const lenis=new Lenis({lerp:.09});const raf=(t:number)=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);
  gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.fromTo(el,{y:56,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.15,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
  gsap.utils.toArray<HTMLElement>('.cardMedia,.tabVisual,.widePhoto,.caseHero,.panel img').forEach(el=>{gsap.fromTo(el,{clipPath:'inset(12% 6% 12% 6%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 45%',scrub:1}});
   const img=el.querySelector('img')||(el.tagName==='IMG'?el:null);if(img)gsap.fromTo(img,{scale:1.22,yPercent:-6},{scale:1.05,yPercent:6,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}})});
  gsap.utils.toArray<HTMLElement>('h1,h2').forEach(el=>gsap.fromTo(el,{y:70,opacity:0},{y:0,opacity:1,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
  return ()=>lenis.destroy()},[path]);
 const go=(e:any,href:string)=>{if(href===path)return;e.preventDefault();setMenu(false);const c=curtain.current;if(!c||matchMedia('(prefers-reduced-motion: reduce)').matches){router.push(href);return}c.classList.add('active');setTimeout(()=>router.push(href),620);setTimeout(()=>c.classList.remove('active'),1250)};
 const links=[['/','Início'],['/projetos','Projetos'],['/sobre','Sobre'],['/abordagem','Abordagem']];
 return <><div className="gridLines"/><div ref={curtain} className="curtain">{Array.from({length:9}).map((_,i)=><span key={i} style={{transitionDelay:`${i*45}ms`}}/>)}<div className="curtainLogo"><Logo/></div></div>
 <header><Link href="/" onClick={e=>go(e,'/')} className="brand"><Logo/></Link>
 <nav className="navBox">{links.map(([h,l])=><Link key={h} href={h} onClick={e=>go(e,h)} className={path===h?'active':''}>{l}</Link>)}</nav>
 <Link href="/contato" onClick={e=>go(e,'/contato')} className="cta">Vamos conversar</Link>
 <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?'×':'☰'}</button></header>
 {menu&&<div className="mobileMenu">{[...links,['/contato','Contato']].map(([h,l])=><Link key={h} href={h} onClick={e=>go(e,h)}>{l}</Link>)}</div>}
 <aside className="rail left"><a href="https://github.com/NeykerArias" target="_blank">GH</a><a href="https://www.linkedin.com/in/neyker-arias-9a956b207/" target="_blank">IN</a><a href="https://www.instagram.com/arias.tecnologia/" target="_blank">IG</a></aside>
 <aside className="rail right">ARIAS</aside>
 <main>{children}</main>
 <footer><div className="wrap"><h2>Vamos construir <em>o próximo nível.</em><span className="bigArrow">↗</span></h2><a className="mail" href="mailto:ariastecnologias@gmail.com">ariastecnologias@gmail.com</a><div className="wordmark">ARIAS</div><div className="footLine"><span>© 2026 Neyker Arias</span><span>GitHub · LinkedIn · Instagram</span><span><Link href="/legal">Legal</Link> · Manaus, AM</span></div></div></footer></>}
