import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { useProfile } from '../hooks/useProfile'
import { fetchProjects } from '../services/portfolioApi'

export default function ProjectsPage() {
  const { data: projects } = useApiData(fetchProjects, siteData.projects, 'projects')
  const { github } = useProfile()
  const [lead, ...rest] = projects

  return (
    <>
      <PageIntro title="Projects" description="Personal projects built to practise real backend problems: permissions, payments, real-time messaging and background work." />
      <section className="section">
        <div className="shell">
          {lead && <ProjectCard project={lead} lead />}
          <div className="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2">
            {rest.map((project) => <ProjectCard key={project.name} project={project} detailed />)}
          </div>
          <p className="mt-16 border-t border-line pt-8 text-muted">
            More code is on <a href={github} target="_blank" rel="noreferrer" className="font-medium text-accent underline underline-offset-4">my GitHub profile</a>.
          </p>
        </div>
      </section>
    </>
  )
}
