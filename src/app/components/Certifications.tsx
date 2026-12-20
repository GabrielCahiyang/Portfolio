import { useState } from "react";
import { ArrowUpRight, Clock3, Maximize2 } from "lucide-react";
import { Modal } from "./Modal";

const badge = "https://www.credly.com/badges/957019c5-a490-48a8-9047-b95a83c59398/public_url";
const certificate = import.meta.env.BASE_URL + "aws-certificate.png";

export function Certifications() {
  const [preview, setPreview] = useState(false);
  return (
    <section className="wrap block" id="certifications">
      <div className="section-heading"><h2>Certifications</h2></div>
      <article className="credential">
        <button className="certificate" aria-label="Enlarge AWS Academy certificate" onClick={() => setPreview(true)}>
          <img src={certificate} alt="AWS Academy Cloud Foundations certificate of completion" loading="lazy"/>
          <Maximize2 size={18}/>
        </button>
        <div>
          <img className="badge" src={import.meta.env.BASE_URL + "aws-badge.png"} alt="AWS Academy training badge" loading="lazy"/>
          <h3>AWS Academy Graduate – Cloud Foundations</h3>
          <p>Amazon Web Services Training and Certification · 2026</p>
          <p>Completed training in cloud architecture, core AWS services, security, pricing and support.</p>
          <a href={badge} target="_blank" rel="noopener noreferrer" className="text-link">Verify on Credly <ArrowUpRight size={17}/></a>
        </div>
      </article>
      {["EC-Council Cybersecurity", "SAP Certification"].map(name => (
        <div className="pending" key={name}>
          <h3>{name}</h3><p><Clock3 size={16}/> Awaiting certificate</p>
        </div>
      ))}
      {preview && <Modal title="AWS Academy Cloud Foundations" wide onClose={() => setPreview(false)}>
        <a href={certificate} target="_blank" rel="noopener noreferrer" aria-label="Open full-size certificate">
          <img className="full-image" src={certificate} alt="AWS Academy Cloud Foundations certificate"/>
        </a>
      </Modal>}
    </section>
  );
}
