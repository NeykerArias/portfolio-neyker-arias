'use client';
import {Magnetic} from '@/components/Chrome';
export default function Page(){
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const f=new FormData(e.currentTarget);
    const msg=`Hi Neyker, I'm ${f.get('nome')}.%0A%0A${encodeURIComponent(String(f.get('mensagem')||''))}%0A%0AService: ${encodeURIComponent(String(f.get('servico')||''))} · Organization: ${encodeURIComponent(String(f.get('org')||'-'))} · Email: ${encodeURIComponent(String(f.get('email')||''))}`;
    open(`https://wa.me/5592982375858?text=${msg}`,'_blank');
  };
  return <section className="contactPage">
    <div className="contactTop">
      <img className="avatar" src="/neyker-estudio.webp" alt="Neyker Arias"/>
      <h1>Let's start<br/>a project together</h1>
    </div>
    <div className="contactGrid">
      <form onSubmit={submit}>
        <div className="field"><label><span className="n">01</span>What is your name?</label><input name="nome" required placeholder="Your name *"/></div>
        <div className="field"><label><span className="n">02</span>What is your email?</label><input name="email" type="email" required placeholder="you@company.com *"/></div>
        <div className="field"><label><span className="n">03</span>What is the name of your organization?</label><input name="org" placeholder="Company or project"/></div>
        <div className="field"><label><span className="n">04</span>What service are you looking for?</label>
          <select name="servico" defaultValue="Professional website">
            <option>Professional website</option><option>System / automation</option><option>Networks &amp; infrastructure</option><option>Cameras &amp; security</option><option>IT support</option><option>Other</option>
          </select></div>
        <div className="field"><label><span className="n">05</span>Your message</label><textarea name="mensagem" rows={4} required placeholder="Tell me about your project... *"/></div>
        <div className="sendRow"><Magnetic><button className="btn blue circle" type="submit">Send it!</button></Magnetic></div>
      </form>
      <aside className="contactSide">
        <div><span className="label" style={{color:'#fff'}}>Contact details</span>
          <a href="mailto:ariastecnologias@gmail.com">ariastecnologias@gmail.com</a>
          <a href="https://wa.me/5592982375858" target="_blank" rel="noreferrer">(92) 98237-5858</a></div>
        <div><span className="label" style={{color:'#fff'}}>Socials</span>
          <a href="https://github.com/NeykerArias" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/neyker-arias-9a956b207/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://instagram.com/arias.tecnologia" target="_blank" rel="noreferrer">Instagram</a></div>
        <div><span className="label" style={{color:'#fff'}}>Location</span>
          <a>Manaus, Amazonas — Brazil</a></div>
      </aside>
    </div>
    <div className="contactFoot footBar">
      <span>© 2026 Neyker Arias — ARIAS Tecnologia</span>
      <span>Manaus, AM</span>
    </div>
  </section>;
}
