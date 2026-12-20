import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const items = [
  ["projects", "Work"],
  ["about", "About"],
  ["achievements", "Awards"],
  ["certifications", "Certifications"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id], footer");
    function track() {
      let current = "";
      sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 110) current = section.id;
      });
      setActive(current);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header}>
      <div className="wrap mast">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img width="35" height="30" src={import.meta.env.BASE_URL + "mark.svg"} alt="" />Gabzcah
        </a>
        <button className="icon menu" aria-label={open ? "Close menu" : "Open menu"}
          ref={toggle} aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {items.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="pill talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17}/></a>
      </div>
    </header>
  );
}
