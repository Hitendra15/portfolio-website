import { ArrowUpRight, Github } from 'lucide-react'

function ProjectLinks({ project }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
      {project.href && <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Source code: ${project.name}`} className="text-link"><Github size={18} aria-hidden="true" /> Source code</a>}
      {project.liveHref && <a href={project.liveHref} target="_blank" rel="noreferrer" aria-label={`Live demo: ${project.name}`} className="text-link">Live demo <ArrowUpRight size={18} aria-hidden="true" /></a>}
    </div>
  )
}

/** `lead` shows one project across the full width with its screenshot beside the text. */
export default function ProjectCard({ project, lead = false, detailed = false }) {
  return (
    <article className={lead ? 'grid items-center gap-7 md:grid-cols-[1.25fr_1fr] md:gap-12' : 'flex flex-col'}>
      {project.image && (
        <div className="shot"><img src={project.image} alt={`Screenshot of ${project.name}`} width="960" height="600" loading="lazy" /></div>
      )}
      <div className={lead || !project.image ? '' : 'mt-5'}>
        <h3 className={lead ? 'text-2xl' : 'text-xl'}>{project.name}</h3>
        <p className="mt-2.5 max-w-[60ch] text-muted">{project.description}</p>
        {(lead || detailed) && project.highlights.length > 0 && (
          <ul className="bullets mt-4 text-base">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        )}
        <p className="mt-4 text-base text-muted">{project.stack.join(', ')}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
