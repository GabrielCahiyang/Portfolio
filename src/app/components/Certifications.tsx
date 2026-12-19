import { motion } from "motion/react";
import { Award, ExternalLink, ShieldCheck, Clock3 } from "lucide-react";

// Add future credentials to this list as they are earned.
const certifications = [
  {
    title: "AWS Academy Graduate - Cloud Foundations",
    issuer: "Amazon Web Services Training and Certification",
    description: "Completed AWS Academy Cloud Foundations, covering cloud concepts, core AWS services, security, architecture, pricing, and support.",
    image: "aws-certificate.png",
    badge: "aws-badge.png",
    link: "https://www.credly.com/badges/957019c5-a490-48a8-9047-b95a83c59398/public_url",
    year: "2026",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-16 py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 tracking-tight">Certifications</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">Training and credentials in technology</p>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((certification) => (
              <article key={certification.title} className="overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-sm">
                <a href={certification.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${certification.title} credential`} className="block bg-muted">
                  <img src={`${import.meta.env.BASE_URL}${certification.image}`} alt="AWS Academy Cloud Foundations certificate of completion" className="w-full aspect-[792/612] object-contain" loading="lazy" />
                </a>
                <div className="p-6">
                  <img src={`${import.meta.env.BASE_URL}${certification.badge}`} alt="AWS Academy Cloud Foundations training badge" className="w-20 h-20 object-contain mb-4" loading="lazy" />
                  <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3"><Award size={18} /> {certification.issuer} · {certification.year}</div>
                  <h3 className="text-xl font-semibold mb-2">{certification.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{certification.description}</p>
                  <a href={certification.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">View credential <ExternalLink size={16} /></a>
                </div>
              </article>
            ))}
            {[
              { title: "EC-Council Cybersecurity", icon: ShieldCheck },
              { title: "SAP Certification", icon: Award },
            ].map(({ title, icon: Icon }) => (
              <article key={title} className="flex flex-col justify-center rounded-2xl border border-dashed border-primary/30 bg-card/70 p-8 min-h-64">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon size={24} /></div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Certificate details will be added when available.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary"><Clock3 size={16} /> Awaiting certificate</span>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
