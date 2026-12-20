import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "./projectsData";

export function ProjectDetails({ project }: { project: Project }) {
  const { githubLink, repositories, features, tech, description } = project;
  const links = repositories ?? (githubLink ? [{
    label: githubLink.includes("?tab=") ? "GitHub profile" : "View code", url: githubLink,
  }] : []);
  return (
    <div className="project-info">
      <p>{description}</p>
      {features && <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
      <div className="tech">{tech.map(tool => <span key={tool}>{tool}</span>)}</div>
      {links.map(({ url, label }) => (
        <a className="text-link" key={url} href={url} target="_blank" rel="noopener noreferrer">
          <Github size={17}/> {label} <ArrowUpRight size={15}/>
        </a>
      ))}
    </div>
  );
}
