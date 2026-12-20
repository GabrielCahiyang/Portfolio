import { ArrowDown, Mail } from "lucide-react";
import { SocialLinks } from "./Contact";

export function Hero() {
  return (
    <section id="home" className="hero wrap">
      <div className="intro">
        <div className="greeting">
          <img src={import.meta.env.BASE_URL + "profile.jpg"} alt="" width="44" height="44"/>
          Hi, I’m Gabriel Cahiyang
        </div>
        <h1>Full-stack &amp;<br/>Applied AI<br/>Developer<span>.</span></h1>
        <p>I build web and mobile apps at <strong>Cenixys</strong> and develop AI tools that run on clients’ own hardware.</p>
        <div className="actions">
          <a href="#projects" className="pill">View work <ArrowDown size={18}/></a>
          <SocialLinks compact />
          <a className="icon" href="mailto:gabzcah@gmail.com" aria-label="Email Gabriel"><Mail size={21}/></a>
        </div>
      </div>
      <div className="art" aria-hidden="true">
        <i/><i/><i/><i/>
        <img src={import.meta.env.BASE_URL + "trefoil.webp"} width="1350" height="1350" alt=""/>
      </div>
    </section>
  );
}
