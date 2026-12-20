import { ArrowUp, ArrowUpRight, Github, Facebook, Linkedin } from "lucide-react";

const socials = [
  { name: "GitHub", url: "https://github.com/GabrielCahiyang", Icon: Github },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/gabriel-cahiyang-63224b306/", Icon: Linkedin },
  { name: "Facebook", url: "https://www.facebook.com/Rival.d.orig", Icon: Facebook },
];

export function SocialLinks({ compact = false }) {
  return socials.slice(0, compact ? 2 : socials.length).map(({ name, url, Icon }) => (
    <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}
      className={compact ? "icon" : "text-link"}>
      {compact ? <Icon size={21} /> : <>{name} <ArrowUpRight size={15} /></>}
    </a>
  ));
}

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let’s talk<span>.</span></h2>
        <div className="contact-links">
          <a className="text-link" href="mailto:gabzcah@gmail.com">gabzcah@gmail.com <ArrowUpRight /></a>
          <a href="tel:+639383309742">+63 938 330 9742</a>
        </div>
        <div className="socials"><SocialLinks /></div>
        <div className="credits">
          <small>© {new Date().getFullYear()} Ernst Livin Gabriel B. Cahiyang</small>
          <a className="text-link" href="#home">Back to top <ArrowUp size={16}/></a>
        </div>
      </div>
    </footer>
  );
}
