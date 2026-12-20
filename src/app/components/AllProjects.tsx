import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { projects } from "./projectsData";
import { ProjectDetails } from "./ProjectDetails";
import { Modal } from "./Modal";

const platforms = {
  All: /.*/,
  Web: /web/i,
  Mobile: /android|mobile/i,
  Desktop: /desktop|windows/i,
};

export function AllProjects({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<keyof typeof platforms>("All");
  const matches = projects.filter(project =>
    platforms[filter].test(project.platform) &&
    [project.title, project.description, project.platform, ...project.tech]
      .join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <Modal title="All projects" onClose={onClose} wide>
      <div className="archive-controls">
        <label className="search">
          <Search size={18}/>
          <input type="search" aria-label="Search projects" placeholder="Search projects or tools"
            value={query} onChange={event => setQuery(event.target.value)}/>
        </label>
        <div className="filters">
          {(Object.keys(platforms) as (keyof typeof platforms)[]).map(name => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          ))}
          <span aria-live="polite">{matches.length} {matches.length === 1 ? "project" : "projects"}</span>
        </div>
      </div>
      <div className="archive-list" key={query + filter}>
        {matches.map(project => (
          <details key={project.title}>
            <summary>{project.title}<small>{project.platform}</small><ChevronDown size={18}/></summary>
            <ProjectDetails project={project} />
          </details>
        ))}
        {!matches.length && <p>No matches. Try another search or platform.</p>}
      </div>
    </Modal>
  );
}
