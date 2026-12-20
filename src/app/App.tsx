import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { About } from "./components/About";
import { Achievements } from "./components/Achievements";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to work</a>
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <About />
        <Achievements />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}
