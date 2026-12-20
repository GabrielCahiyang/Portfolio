import { useState } from "react";
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { projects, type Project } from "./projectsData";
import { ProjectDetails } from "./ProjectDetails";
import { AllProjects } from "./AllProjects";
import { Modal } from "./Modal";

type Showcase = {
  project: Project;
  style: string;
  category: string;
  screens: { file: string; label: string }[];
};

const selected: Showcase[] = [
  {
    project: projects.find(p => p.title === "eFlow e-Governance")!,
    style: "eflow", category: "Civic technology",
    screens: [{ file: "eflow", label: "eFlow sign-in and LEDIPO workplan" }],
  },
  {
    project: projects.find(p => p.title === "PAKYAW")!,
    style: "pakyaw", category: "Ride-hailing",
    screens: [
      { file: "pakyaw-pickup", label: "Passenger pickup" },
      { file: "pakyaw-ride", label: "Ride in progress" },
      { file: "pakyaw-trip", label: "Trip details" },
      { file: "pakyaw-sign-in", label: "Driver sign-in" },
      { file: "pakyaw-driver", label: "Driver map" },
      { file: "pakyaw-check", label: "Driver readiness checks" },
    ],
  },
  {
    project: projects.find(p => p.title === "ElderEase")!,
    style: "elderease", category: "Elder care",
    screens: [{ file: "elderease", label: "ElderEase client login" }],
  },
];

function imagePath(file: string) {
  return import.meta.env.BASE_URL + "projects/" + file + ".png";
}

function ProjectPreview({ item, onClose }: { item: Showcase; onClose: () => void }) {
  const { screens, project, style } = item;
  const [index, setIndex] = useState(0);
  const { file, label } = screens[index];
  const step = (direction: number) => setIndex(i => (i + direction + screens.length) % screens.length);

  return (
    <Modal title={project.title} onClose={onClose} wide>
      <div className={"showcase " + (style === "pakyaw" ? "mobile-app" : "")}>
        <div className="screen-viewer">
          <a className="screen-link" href={imagePath(file)} target="_blank" rel="noopener noreferrer"
            aria-label={"Open full-size screenshot of " + label}>
            <img src={imagePath(file)} alt={label} />
            <Maximize2 size={17}/>
          </a>
          {screens.length > 1 && (
            <div className="pager">
              <button className="icon" aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft/></button>
              <span aria-live="polite">{label}<small>{index + 1} / {screens.length}</small></span>
              <button className="icon" aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight/></button>
            </div>
          )}
        </div>
        <ProjectDetails project={project}/>
      </div>
    </Modal>
  );
}

export function Projects() {
  const [current, select] = useState<Showcase | null>(null);
  const [archive, setArchive] = useState(() => location.hash === "#all-projects");
  return (
    <section className="wrap block work" id="projects">
      <div className="section-heading">
        <h2>Selected work</h2>
        <button className="text-link" onClick={() => setArchive(true)}>
          All projects ({projects.length}) <ArrowRight size={18}/>
        </button>
      </div>
      <div className="selected">
        {selected.map(item => {
          const { project, style, screens, category } = item;
          return (
            <article className="project" key={project.title}>
              <button type="button" onClick={() => select(item)} aria-label={"Explore " + project.title}>
                <span className={"cover " + style}>
                  {style === "pakyaw" ? (
                    <>
                      <img className="phone" src={imagePath("pakyaw-driver")} loading="lazy" alt=""/>
                      <img className="phone" src={imagePath("pakyaw-pickup")} loading="lazy" alt=""/>
                    </>
                  ) : (
                    <span className="browser-frame">
                      <img src={imagePath(screens[0].file)} loading="lazy" alt=""/>
                    </span>
                  )}
                </span>
                <span className="project-name">{project.title}<ArrowUpRight size={22}/></span>
              </button>
              <p>{category} <span>·</span> {project.platform}</p>
            </article>
          );
        })}
      </div>
      {current && <ProjectPreview item={current} onClose={() => select(null)}/>}
      {archive && <AllProjects onClose={() => setArchive(false)} />}
    </section>
  );
}
