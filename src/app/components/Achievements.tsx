import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Modal } from "./Modal";

type Award = {
  title: string;
  result: string;
  year: string;
  images: string[];
};

const awards: Award[] = [
  {
    title: "STI Ormoc CodeFest", year: "2026", result: "Champion",
    images: ["CODEFEST 2026 CHAMPION.jpg"],
  },
  {
    title: "Tatak Ormoc Business Awards", year: "2026",
    result: "Certificate of Appreciation for helping build the Ormoc City LGU’s official polling website for the Consumers’ Choice category.",
    images: ["ormoc-appreciation.jpg"],
  },
  {
    title: "PayTaca BCH Hackathon", year: "2026",
    result: "PASADA reached the top four and won the ₱5,000 Best UI/UX Award.",
    images: ["PayTaca BCH Hackathon 1.jpg", "PayTaca BCH Hackathon 2.jpg"],
  },
  {
    title: "STI Bacolod Cluster CodeFest", year: "2026", result: "Second runner-up",
    images: ["CODEFEST 2026 cluster 2nd runner up.jpg", "CODEFEST 2026 cluster 2nd runner up2.jpg", "CODEFEST 2026 cluster 2nd runner up3.jpg"],
  },
  {
    title: "LGU Ormoc Business Plan", year: "2025",
    result: "Represented STI Ormoc with PAKYAW, a ride-hailing prototype that placed in the top two.",
    images: ["PAKYAW_IMG1.jpg", "PAKYAW_IMG2.jpg", "PAKYAW_IMG3.jpg", "PAKYAW_IMG5.jpg", "PAKYAW_IMG6.jpg"],
  },
  {
    title: "STI College CodeFest", year: "Sep 2026", result: "First runner-up", images: [],
  },
  {
    title: "Byte Forward Competition", year: "2025",
    result: "Represented STI College Ormoc and placed in the top 10 among more than 60 schools.",
    images: ["Byte Forward Competition.jpg", "Byte Forward Competition2.jpg", "Byte Forward Competition stage.jpg"],
  },
  {
    title: "Philippine Military Cyber Defense", year: "2025",
    result: "Placed in the top 10 in a cyber defense exercise with at least 21 schools.",
    images: ["Philippine Military Cyber Defense.jpg", "Philippine Military Cyber Defense cert.jpg", "Philippine Military Cyber Defense pos.jpg"],
  },
  { title: "STI College CodeFest", year: "2025", result: "Second runner-up", images: [] },
  {
    title: "EVCO Competition", year: "2024",
    result: "Represented STI College Ormoc.",
    images: ["EVCO Competition.jpg", "EVCO Competition2.jpg"],
  },
  { title: "STI College CodeFest", year: "2024", result: "First runner-up", images: [] },
  { title: "STI College CodeFest", year: "2023", result: "Second runner-up", images: [] },
];

function photo(name: string) {
  return import.meta.env.BASE_URL + encodeURIComponent(name);
}

function Gallery({ award, onClose }: { award: Award; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const total = award.images.length;
  const change = (step: number) => setIndex(i => (i + step + total) % total);
  return (
    <Modal title={award.title} onClose={onClose} wide>
      <figure>
        <a href={photo(award.images[index])} target="_blank" rel="noopener noreferrer" aria-label="Open full-size photo">
          <img className="full-image" src={photo(award.images[index])} alt={award.title + " · " + award.year}/>
        </a>
        <figcaption>
          <p>{award.year} · {award.result}</p>
          {total > 1 && <div className="pager">
            <button aria-label="Previous photo" className="icon" onClick={() => change(-1)}><ChevronLeft/></button>
            <span aria-live="polite">{index + 1} / {total}</span>
            <button aria-label="Next photo" className="icon" onClick={() => change(1)}><ChevronRight/></button>
          </div>}
        </figcaption>
      </figure>
    </Modal>
  );
}

export function Achievements() {
  const [selected, select] = useState<Award | null>(null);
  function row(award: Award) {
    const key = award.title + award.year;
    const content = <>
      <span className="award-year">{award.year}</span>
      <span><strong>{award.title}</strong><span className="result">{award.result}</span></span>
    </>;
    return award.images.length ? (
      <button key={key} className="award" onClick={() => select(award)}>
        {content}<ArrowUpRight size={19}/>
      </button>
    ) : <div key={key} className="award">{content}</div>;
  }

  return (
    <section id="achievements" className="wrap block">
      <div className="section-heading"><h2>Awards & recognition</h2></div>
      <div className="honors">
        <button className="champion" onClick={() => select(awards[0])}>
          <img src={photo(awards[0].images[0])} loading="lazy" alt=""/>
          <span><b>STI Ormoc CodeFest 2026</b>Champion</span><Maximize2 size={19}/>
        </button>
        <div>
          <h3 className="featured-title">Featured awards</h3>
          {awards.slice(1,5).map(row)}
          <details>
            <summary>More competitions <ChevronDown size={20}/></summary>
            {awards.slice(5).map(row)}
          </details>
        </div>
      </div>
      {selected && <Gallery award={selected} onClose={() => select(null)}/>}
    </section>
  );
}
