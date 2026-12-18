'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import Lenis from 'lenis';

export function Globe({size=30}:{size?:number}){
  return <span className="globe"><svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20M3.5 6h17M3.5 18h17"/></svg></span>;
}

export function Magnetic({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const el=ref.current;if(!el||matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let tx=0,ty=0,x=0,y=0,raf=0;
    const loop=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;el.style.transform=`translate(${x}px,${y}px)`;raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);
    const move=(e:MouseEvent)=>{const r=el.getBoundingClientRect();tx=(e.clientX-(r.left+r.width/2))*.35;ty=(e.clientY-(r.top+r.height/2))*.35};
    const leave=()=>{tx=0;ty=0};
    el.addEventListener('mousemove',move);el.addEventListener('mouseleave',leave);
    return ()=>{cancelAnimationFrame(raf);el.removeEventListener('mousemove',move);el.removeEventListener('mouseleave',leave)};
  },[]);
  return <span className="mag" ref={ref}>{children}</span>;
}

export function Lines({lines,delay=0}:{lines:string[];delay?:number}){
  return <>{lines.map((l,i)=><span className="rl" key={i}><span style={{transitionDelay:`${delay+i*.09}s`}}>{l}</span></span>)}</>;
}

const GREETINGS=['Hello','Hola','Bonjour','Ciao','Hallo','Olá','こんにちは','Hello'];
const NAV=[['/projetos','Work'],['/sobre','About'],['/contato','Contact']];
const PAGE_NAME:Record<string,string>={'/':'Home','/projetos':'Work','/sobre':'About','/contato':'Contact','/abordagem':'About','/legal':'Legal','/privacy':'Privacy','/terms':'Terms','/cookies':'Cookies'};

export default function Chrome({children}:{children:React.ReactNode}){
  const path=usePathname(),router=useRouter();
  const [menu,setMenu]=useState(false);
  const [burger,setBurger]=useState(false);
  const [curtain,setCurtain]=useState<'pre'|'gone'|'enter'|'show'>(path==='/'?'pre':'gone');
  const [word,setWord]=useState(GREETINGS[0]);
  const [time,setTime]=useState('');
  const busy=useRef(false);
  const darkPage=path==='/contato';

  /* preloader */
  useEffect(()=>{
    if(path!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches){setCurtain('gone');return}
    let i=0;
    const iv=setInterval(()=>{i++;if(i<GREETINGS.length)setWord(GREETINGS[i])},240);
    const t=setTimeout(()=>{clearInterval(iv);setCurtain('gone')},2050);
    return ()=>{clearInterval(iv);clearTimeout(t)};
  },[]);

  /* lenis + burger + reveals */
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis=reduced?null:new Lenis({lerp:.09});
    let raf=0;const loop=(t:number)=>{lenis?.raf(t);raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);
    const onScroll=()=>setBurger(scrollY>innerHeight*.85);
    addEventListener('scroll',onScroll,{passive:true});onScroll();
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
    const scan=()=>document.querySelectorAll('.rl:not(.in),.fadeUp:not(.in)').forEach(el=>io.observe(el));
    scan();const mo=new MutationObserver(scan);mo.observe(document.body,{childList:true,subtree:true});
    return ()=>{cancelAnimationFrame(raf);lenis?.destroy();removeEventListener('scroll',onScroll);io.disconnect();mo.disconnect()};
  },[path]);

  /* relógio Manaus */
  useEffect(()=>{
    const f=()=>setTime(new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'America/Manaus'}).format(new Date()));
    f();const iv=setInterval(f,1000);return ()=>clearInterval(iv);
  },[]);

  /* transição de página */
  useEffect(()=>{
    const click=(e:MouseEvent)=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      const a=(e.target as HTMLElement).closest('a');if(!a)return;
      const href=a.getAttribute('href');if(!href||!href.startsWith('/')||a.target==='_blank')return;
      if(href===path||busy.current){if(href===path)e.preventDefault();return}
      e.preventDefault();e.stopPropagation();
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){setMenu(false);router.push(href);scrollTo(0,0);return}
      busy.current=true;setMenu(false);
      setWord(PAGE_NAME[href]||'Work');
      setCurtain('enter');
      requestAnimationFrame(()=>requestAnimationFrame(()=>setCurtain('show')));
      setTimeout(()=>{router.push(href);scrollTo(0,0);
        setTimeout(()=>{setCurtain('gone');busy.current=false},450);
      },680);
    };
    document.addEventListener('click',click,true);
    return ()=>document.removeEventListener('click',click,true);
  },[path,router]);

  useEffect(()=>{setMenu(false)},[path]);

  return <>
    <div className={`curtain ${curtain==='gone'?'gone':curtain}`} aria-hidden={curtain==='gone'}>
      <div className="word"><span className="dot"/>{word}</div>
    </div>

    <header className={`site ${darkPage?'onDark':''}`}>
      <Link className="brand" href="/"><span>© Neyker Arias</span><span>© ARIAS Tecnologia</span></Link>
      <nav className="top">
        {NAV.map(([href,label])=><Link key={href} href={href} aria-current={path===href?'page':undefined} className={path===href?'active':''}>{label}</Link>)}
      </nav>
    </header>

    <button className={`burgerBtn ${burger||menu?'visible':''}`} aria-label="Open menu" aria-expanded={menu} aria-controls="menu-panel" tabIndex={burger||menu?0:-1} onClick={()=>setMenu(true)}>
      <span><i/><i/></span>
    </button>
    <div className={`menuOverlay ${menu?'open':''}`} onClick={()=>setMenu(false)}/>
    <aside id="menu-panel" className={`menuPanel ${menu?'open':''}`} aria-hidden={!menu} inert={!menu}>
      <Magnetic><button className="closeBtn" aria-label="Close menu" onClick={()=>setMenu(false)}>×</button></Magnetic>
      <span className="label">Navigation</span>
      <nav className="menuLinks">
        <Link href="/" aria-current={path==='/'?'page':undefined} className={path==='/'?'active':''}>Home</Link>
        {NAV.map(([href,label])=><Link key={href} href={href} aria-current={path===href?'page':undefined} className={path===href?'active':''}>{label}</Link>)}
      </nav>
      <div className="menuFoot">
        <span className="label">Socials</span>
        <div className="socials">
          <a href="https://github.com/NeykerArias" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/neyker-arias-9a956b207/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://instagram.com/arias.tecnologia" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </aside>

    <main>{children}</main>

    {path!=='/contato'&&<footer className="site">
      <div className="ctaRow">
        <div className="avatarRow">
          <img className="avatar" src="/neyker-estudio-sm.webp" alt="Neyker Arias" width={96} height={96} loading="lazy" decoding="async"/>
          <h2>Let's work<br/>together</h2>
        </div>
        <Magnetic><Link className="btn blue circle" href="/contato">Get in touch</Link></Magnetic>
      </div>
      <div className="pills">
        <Magnetic><a className="btn" href="mailto:ariastecnologias@gmail.com">ariastecnologias@gmail.com</a></Magnetic>
        <Magnetic><a className="btn" href="https://wa.me/5592982375858" target="_blank" rel="noreferrer">+55 92 98237-5858</a></Magnetic>
      </div>
      <div className="footBar">
        <span><span className="label" style={{display:'block',marginBottom:8}}>Version</span>© 2026 Neyker Arias<br/><span className="socials" style={{marginTop:10}}><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link></span></span>
        <span><span className="label" style={{display:'block',marginBottom:8}}>Local time</span>Manaus, Brazil — {time}</span>
        <span><span className="label" style={{display:'block',marginBottom:8}}>Socials</span>
          <span className="socials">
            <a href="https://github.com/NeykerArias" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/neyker-arias-9a956b207/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://instagram.com/arias.tecnologia" target="_blank" rel="noreferrer">Instagram</a>
          </span></span>
      </div>
    </footer>}
  </>;
}
