import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchProjects } from '../services/portfolioApi'
import ProjectCard from './ProjectCard'

/** Home page: the first featured project in full, then the next two. */
export default function Projects() {
  const { data } = useApiData(fetchProjects, siteData.projects, 'projects')
  const [lead, ...rest] = data.filter((project) => project.featured)
  if (!lead) return null

  return (
    <section id="projects" className="section">
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 className="title">Selected projects</h2>
          <Link to="/projects" className="text-link">All projects <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="reveal"><ProjectCard project={lead} lead /></div>
        <div className="reveal mt-14 grid gap-12 md:grid-cols-2">
          {rest.slice(0, 2).map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  )
}
