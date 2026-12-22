import { Github } from 'lucide-react'
import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchFeaturedProjects } from '../services/portfolioApi'
import ProjectLinks from './ProjectLinks'
import SectionHeading from './SectionHeading'

const colors = [
  'bg-blue-50 text-blue-700',
  'bg-violet-50 text-violet-700',
  'bg-emerald-50 text-emerald-700',
]

// The home page features the first six projects.
const featuredFallback = siteData.projects.slice(0, 6)

export default function FeaturedProjects() {
  const { data: projects } = useApiData(
    fetchFeaturedProjects,
    featuredFallback,
    'featured projects',
  )

  return (
    <section id="projects" className="section-pad bg-slate-50">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="A few things I've been building."
            description="A selection of backend projects that demonstrate my approach to APIs, application workflows and practical problem-solving."
          />

          <a
            href={siteData.github}
            target="_blank"
            rel="noreferrer"
            className="link-arrow mb-1 shrink-0"
          >
            More on GitHub <Github size={16} />
          </a>
        </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.name} className="project-card flex flex-col">
                <div
                  className={`flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-slate-100 ${
                    colors[index % colors.length]
                  }`}
                >
                  {project.image ? (
                    <img src={project.image.src} alt={project.image.alt} width="960" height="600" loading="lazy" className="h-full w-full object-cover object-left-top" />
                  ) : (
                    <span aria-hidden="true" className="font-display text-7xl font-extrabold tracking-[-.08em] opacity-70">
                      {project.mark}
                    </span>
                  )}
                </div>

                <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[.16em] text-blue-700">
                  {project.category}
                </p>

                <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-slate-950">
                  {project.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-bold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ProjectLinks project={project} />
              </article>
            ))}
          </div>
      </div>
    </section>
  )
}