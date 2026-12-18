'use client';import {useState} from 'react';
export default function Page(){const [sent,setSent]=useState(false);
return <section className="wrap pageTop"><p className="eyebrow">CONTATO</p><h1 className="pageTitle">Vamos<br/><em>conversar.</em></h1>
<div className="contactGrid"><form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);location.href=`mailto:ariastecnologias@gmail.com?subject=${encodeURIComponent('Projeto — '+f.get('tipo'))}&body=${encodeURIComponent(String(f.get('mensagem'))+'\n\n'+f.get('nome')+' · '+f.get('email'))}`;setSent(true)}}>
<label>Nome<input name="nome" required placeholder="Seu nome"/></label><label>E-mail<input name="email" type="email" required placeholder="voce@empresa.com"/></label>
<label>Tipo de projeto<select name="tipo"><option>Site profissional</option><option>Sistema / automação</option><option>Redes & suporte</option><option>CFTV & segurança</option></select></label>
<label>Mensagem<textarea name="mensagem" required rows={6} placeholder="Conte o problema, a ideia ou o processo repetitivo."/></label>
<button className="btn">Enviar mensagem ↗</button>{sent&&<p className="ok">Sua mensagem abriu no seu e-mail, pronta para enviar.</p>}</form>
<aside>{[['E-mail','ariastecnologias@gmail.com'],['Localização','Manaus, Amazonas, Brasil'],['GitHub','github.com/NeykerArias'],['LinkedIn','neyker-arias'],['Instagram','@arias.tecnologia']].map(([k,v])=><div key={k}><span>{k}</span><b>{v}</b></div>)}</aside></div></section>}
