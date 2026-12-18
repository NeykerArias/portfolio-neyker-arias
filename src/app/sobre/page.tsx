export const metadata={title:'About — Neyker Arias',description:'IT support analyst and software developer in Manaus, Brazil. Networks, cybersecurity, infrastructure and websites.',alternates:{canonical:'/sobre'},openGraph:{images:['/og-neyker.jpg'],title:'About — Neyker Arias',description:'IT support analyst and software developer in Manaus, Brazil. Networks, cybersecurity, infrastructure and websites.',url:'https://portfolio-neyker-arias.vercel.app/sobre'}};
import Link from 'next/link';
import {Globe,Magnetic} from '@/components/Chrome';
import Parallax from '@/components/Parallax';
export default function Page(){
  return <>
    <section className="aboutHero">
      <h1><span className="rl"><span>Technology that works,</span></span><span className="rl"><span style={{transitionDelay:'.09s'}}>explained clearly.</span></span></h1>
      <Globe size={40}/>
    </section>
    <section className="aboutGrid">
      <figure className="aboutPhoto main fadeUp">
        <Parallax src="/neyker-about-1.webp" alt="Portrait of Neyker Arias"/>
      </figure>
      <div className="aboutText fadeUp">
        <span className="label" style={{display:'block',marginBottom:34}}>About me</span>
        <p className="lead">I&apos;m <b>Neyker Arias</b>, an IT support analyst based in Manaus, Brazil, working in real operations since 2022 — and the founder of <b>ARIAS Tecnologia</b>, where I build websites, systems and automations for local businesses.</p>
        <p>My day-to-day covers hardware and software support, networks, infrastructure, IP security cameras and data management. That operational background shapes everything I ship: if it doesn&apos;t survive a busy Monday morning, it isn&apos;t finished.</p>
        <p>Through the Cisco Networking Academy I completed the <b>CCNA: Introduction to Networks (ITN)</b> and <b>CCNA: Switching, Routing and Wireless Essentials (SRWE)</b> courses — NetAcad course completion, on the path to the official certification. I&apos;m also studying to become an <b>IT Technician at SENAC</b>, graduating in 2027.</p>
        <p>Native Portuguese and Spanish, intermediate-to-advanced English, and basic French and Italian. I work with clients in Brazil and abroad, always in their language and local currency.</p>
        <p>The goal is clear: become a Cisco network engineer and software developer, and work as a <b>white hat</b> — ethical offensive security in service of the people who build. Every website I deliver has its own structure, professional motion and a senior design standard. No repeated templates.</p>
        <span className="aboutCta"><Magnetic><Link className="btn blue circle" href="/contato">Contact</Link></Magnetic></span>
      </div>
    </section>
    <section className="aboutGallery">
      <figure className="aboutPhoto street fadeUp">
        <Parallax src="/neyker-rua.webp" alt="Neyker Arias on a street in the city"/>
        <figcaption><span className="label">Manaus, Brazil — where it all runs</span></figcaption>
      </figure>
      <figure className="aboutPhoto desk fadeUp">
        <Parallax src="/neyker-about-2.webp" alt="Neyker Arias working on a laptop"/>
        <figcaption><span className="label">Support, networks &amp; code — same desk</span></figcaption>
      </figure>
    </section>
    <section className="knowledge">
      <span className="label fadeUp">Knowledge &amp; skills</span>
      <div className="knowGrid">
        {[
          ['Support & Infrastructure',['IT support — hardware & software','Troubleshooting & diagnostics','Data management','Helpdesk operations','User support & documentation']],
          ['Networks & Security',['Cisco routing & switching','Wireless networks & Wi-Fi','Network diagnostics','IP CCTV — Hikvision','Cybersecurity & white-hat studies']],
          ['Software & Web',['TypeScript & Node.js','Next.js & React','Astro','SQLite & Supabase','Automations & helpdesk systems']],
          ['Motion & Design',['Senior UX/UI','Three.js & interactive 3D','GSAP animation','Scroll experiences','Multi-page websites']],
        ].map(([title,items])=><div className="fadeUp" key={title as string}><h3>{title}</h3><ul>{(items as string[]).map(i=><li key={i}>{i}</li>)}</ul></div>)}
      </div>
      <div className="knowGrid two">
        <div className="fadeUp"><h3>Languages</h3><ul>
          <li>Portuguese — Native</li><li>Spanish — Native</li><li>English — Intermediate / Advanced</li><li>French — Basic</li><li>Italian — Basic</li>
        </ul></div>
        <div className="fadeUp"><h3>Education &amp; training</h3><ul>
          <li>Cisco Networking Academy — CCNA: Introduction to Networks (course completion, 2026)</li>
          <li>Cisco Networking Academy — CCNA: Switching, Routing and Wireless Essentials (course completion, 2026)</li>
          <li>SENAC — IT Technician program (in progress, 2026–2027)</li>
          <li>High school — completed</li>
          <li>IT Support Analyst — in operations since 2022</li>
        </ul></div>
      </div>
    </section>

    <section className="timeline">
      <span className="label fadeUp">Career timeline</span>
      <h2 className="helpTitle fadeUp">Experience, training<br/>&amp; certifications</h2>
      <div className="tlGroup">
        <span className="label fadeUp">Experience</span>
        {[
          ['2023 — Present','IT Support Analyst',"McDonald's — Manaus",'Helpdesk, infrastructure, hardware, networks, operating systems, maintenance and technical documentation.'],
          ['Oct 2023 — Jun 2025','IT Support Analyst Assistant',"McDonald's",'Networks, technical support, hardware, infrastructure and teamwork.'],
          ['Mar — Sep 2023','Attendant',"McDonald's",'Customer service.'],
        ].map(([period,role,org,desc])=><article className="tlRow fadeUp" key={role+period}>
          <div className="tlPeriod">{period}</div>
          <div className="tlMain"><h3>{role}</h3><p>{desc}</p></div>
          <div className="tlOrg">{org}</div>
        </article>)}
      </div>
      <div className="tlGroup">
        <span className="label fadeUp">Training &amp; certifications</span>
        {[
          ['2026','CCNA: Switching, Routing and Wireless Essentials','Cisco Networking Academy','Course completion — switching, routing and wireless essentials.'],
          ['2026','CCNA: Introduction to Networks / Network Fundamentals','Cisco Networking Academy','Course completion — network fundamentals.'],
          ['2026','AI Fundamentals','Cisco Networking Academy','Course completion — artificial intelligence fundamentals.'],
          ['May 2026','HCSA-CCTV','Hikvision','Certified in CCTV — valid until October 2036.'],
          ['2026','Front-End Development','Samsung Ocean','Front-end training.'],
          ['In progress','IT Technician','SENAC Brasil','Technical program in information technology, currently in progress.'],
          ['Aug 2025','Python Data Immersion','Alura','Data immersion with Python.'],
          ['Oct 2024','Computer Hardware Basics','Cisco Networking Academy','Course completion — computer hardware fundamentals.'],
          ['2018 — 2019','Advanced IT','INCES','Advanced information technology training.'],
        ].map(([period,role,org,desc])=><article className="tlRow fadeUp" key={role+period}>
          <div className="tlPeriod">{period}</div>
          <div className="tlMain"><h3>{role}</h3><p>{desc}</p></div>
          <div className="tlOrg">{org}</div>
        </article>)}
      </div>
    </section>
    <section className="threeCols">
      <h2 className="helpTitle fadeUp">I can help you with…</h2>
      <div className="fadeUp"><span className="num">01</span><h3>Support &amp; Networks</h3><p>Fast diagnostics, stable connectivity, Wi-Fi, switches and routers. Real operations since 2022, with clear documentation and communication with every user.</p></div>
      <div className="fadeUp"><span className="num">02</span><h3>Software &amp; Websites</h3><p>Multi-page websites, systems and automations in Next.js, Astro, TypeScript and Node — senior UX/UI, animation, interactive 3D and professional publishing.</p></div>
      <div className="fadeUp"><span className="num">03</span><h3>Security</h3><p>Hikvision IP CCTV, cybersecurity fundamentals and responsible automation. Security as a direction, not an accessory.</p></div>
    </section>
  </>;
}
