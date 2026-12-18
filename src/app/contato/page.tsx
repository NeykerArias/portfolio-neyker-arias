'use client';
import {Magnetic} from '@/components/Chrome';
export default function Page(){
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const f=new FormData(e.currentTarget);
    const msg=`Olá Neyker, sou ${f.get('nome')}.%0A%0A${encodeURIComponent(String(f.get('mensagem')||''))}%0A%0AServiço: ${encodeURIComponent(String(f.get('servico')||''))} · Organização: ${encodeURIComponent(String(f.get('org')||'-'))} · E-mail: ${encodeURIComponent(String(f.get('email')||''))}`;
    open(`https://wa.me/5592982375858?text=${msg}`,'_blank');
  };
  return <section className="contactPage">
    <div className="contactTop">
      <img className="avatar" src="/neyker-estudio.webp" alt="Neyker Arias"/>
      <h1>Vamos iniciar<br/>um projeto juntos</h1>
    </div>
    <div className="contactGrid">
      <form onSubmit={submit}>
        <div className="field"><label><span className="n">01</span>Qual é o seu nome?</label><input name="nome" required placeholder="Seu nome *"/></div>
        <div className="field"><label><span className="n">02</span>Qual é o seu e-mail?</label><input name="email" type="email" required placeholder="voce@empresa.com *"/></div>
        <div className="field"><label><span className="n">03</span>Qual é o nome da sua organização?</label><input name="org" placeholder="Empresa ou projeto"/></div>
        <div className="field"><label><span className="n">04</span>Que serviço você procura?</label>
          <select name="servico" defaultValue="Site profissional">
            <option>Site profissional</option><option>Sistema / automação</option><option>Redes &amp; infraestrutura</option><option>Câmeras &amp; segurança</option><option>Suporte de TI</option><option>Outro</option>
          </select></div>
        <div className="field"><label><span className="n">05</span>Sua mensagem</label><textarea name="mensagem" rows={4} required placeholder="Conte-me sobre o projeto... *"/></div>
        <div className="sendRow"><Magnetic><button className="btn blue circle" type="submit">Enviar!</button></Magnetic></div>
      </form>
      <aside className="contactSide">
        <div><span className="label" style={{color:'#fff'}}>Detalhes de contato</span>
          <a href="mailto:ariastecnologias@gmail.com">ariastecnologias@gmail.com</a>
          <a href="https://wa.me/5592982375858" target="_blank" rel="noreferrer">(92) 98237-5858</a></div>
        <div><span className="label" style={{color:'#fff'}}>Socials</span>
          <a href="https://github.com/NeykerArias" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/neyker-arias-9a956b207/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://instagram.com/arias.tecnologia" target="_blank" rel="noreferrer">Instagram</a></div>
        <div><span className="label" style={{color:'#fff'}}>Local</span>
          <a>Manaus, Amazonas — Brasil</a></div>
      </aside>
    </div>
    <div className="contactFoot footBar">
      <span>© 2026 Neyker Arias — ARIAS Tecnologia</span>
      <span>Manaus, AM</span>
    </div>
  </section>;
}
