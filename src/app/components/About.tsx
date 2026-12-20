import { MapPin } from "lucide-react";
import { Skills } from "./Skills";

export function About() {
  return (
    <section id="about" className="wrap block split">
      <div>
        <h2>About me</h2>
        <p className="location"><MapPin size={17}/> Ormoc City, Philippines</p>
      </div>
      <div className="bio">
        <p>I’m Ernst Livin Gabriel B. Cahiyang, a developer and IT student at STI College Ormoc. I’ve also worked independently since 2023, building web, mobile and desktop apps for clients.</p>
        <p>I’m pursuing AI engineering through projects like eFlow, where I run DeepSeek and Qwen locally for municipal workflows, and ElderEase, where I use OCR to read documents.</p>
        <p>During my contract with Orynx, I helped design the ABA system’s architecture. I built and presented a working backend prototype for technical evaluation before the contract ended.</p>
        <Skills />
      </div>
    </section>
  );
}
