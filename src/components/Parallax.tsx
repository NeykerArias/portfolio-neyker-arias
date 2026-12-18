'use client';
import {useEffect,useRef} from 'react';
export default function Parallax({src,alt}:{src:string;alt:string}){
  const ref=useRef<HTMLImageElement>(null);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const on=()=>{const el=ref.current;if(!el)return;const r=el.parentElement!.getBoundingClientRect();
      const p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      el.style.transform=`translateY(${p*-46}px) scale(1.12)`};
    addEventListener('scroll',on,{passive:true});on();
    return ()=>removeEventListener('scroll',on);
  },[]);
  return <img ref={ref} src={src} alt={alt} loading="lazy" decoding="async"/>;
}
