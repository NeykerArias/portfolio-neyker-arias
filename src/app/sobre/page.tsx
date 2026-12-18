import {Globe} from '@/components/Chrome';
export default function Page(){
  return <>
    <section className="aboutHero">
      <h1><span className="rl"><span>Tecnologia aplicada,</span></span><span className="rl"><span style={{transitionDelay:'.09s'}}>sem enrolação.</span></span></h1>
      <Globe size={40}/>
    </section>
    <section className="aboutGrid">
      <img className="photo fadeUp" src="/neyker-rua.webp" alt="Neyker Arias em Manaus"/>
      <div className="fadeUp">
        <span className="label" style={{display:'block',marginBottom:34}}>Sobre mim</span>
        <p>Sou <b>Neyker Arias</b>, analista de suporte de TI em Manaus desde 2022 e fundador da <b>ARIAS Tecnologia</b>. Trabalho com suporte de hardware e software, redes, infraestrutura, câmeras de segurança IP e desenvolvimento de sites e sistemas.</p>
        <p>Na formação Cisco Networking Academy concluí os cursos <b>CCNA: Introduction to Networks (ITN)</b> e <b>CCNA: Switching, Routing and Wireless Essentials (SRWE)</b> — conclusão de curso NetAcad, no caminho para a certificação oficial. Também curso <b>Técnico em Informática no SENAC</b>, com conclusão prevista para 2027.</p>
        <p>Português e espanhol nativos, inglês intermediário/avançado e noções de francês e italiano. Atendo clientes no Brasil e no exterior, sempre na língua e na moeda local.</p>
        <p>O objetivo é claro: tornar-me engenheiro de redes Cisco e de software, e atuar como <b>white hat</b> — segurança ofensiva ética a serviço de quem constrói. Cada site que entrego nasce com estrutura própria, movimento profissional e padrão de design sênior, sem modelo repetido.</p>
      </div>
    </section>
    <section className="threeCols">
      <div className="fadeUp"><span className="num">01</span><h3>Suporte &amp; Redes</h3><p>Diagnóstico rápido, conectividade estável, Wi-Fi, switches e roteadores. Operação real desde 2022, com documentação e comunicação clara com o usuário.</p></div>
      <div className="fadeUp"><span className="num">02</span><h3>Software &amp; Sites</h3><p>Sites multipáginas, sistemas e automações em Next.js, Astro, TypeScript e Node — com UX/UI sênior, animações, 3D interativo e publicação profissional.</p></div>
      <div className="fadeUp"><span className="num">03</span><h3>Segurança</h3><p>CFTV IP Hikvision, fundamentos de cibersegurança e automação responsável. Segurança como direção, não como acessório.</p></div>
    </section>
  </>;
}
