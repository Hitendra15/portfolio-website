import { ArrowUpRight, Github } from 'lucide-react'

export default function ProjectLinks({ project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      {project.href !== '#' && (
        <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.label}: ${project.name}`} className="link-arrow">
          <Github size={16} /> {project.label}
        </a>
      )}
      {project.liveHref && project.liveHref !== project.href && (
        <a href={project.liveHref} target="_blank" rel="noreferrer" aria-label={`Live demo: ${project.name}`} className="link-arrow">
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  )
}
