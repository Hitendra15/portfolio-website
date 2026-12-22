import { Braces, LayoutDashboard, Server, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import Section from '../components/Section'
import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchServices } from '../services/portfolioApi'

const icons = { server: Server, braces: Braces, layout: LayoutDashboard, workflow: Workflow }
const steps = [
  'Understand the requirement and expected outcome',
  'Plan the data model, workflow and technical approach',
  'Build in clear, reviewable steps',
  'Test, refine and prepare for handover',
]

export default function ServicesPage() {
  const { data: services } = useApiData(fetchServices, siteData.services, 'services')

  return (
    <>
      <PageIntro title="Services" description="Backend features, APIs and business applications, built with Python and Django." />
      <Section title="What I can build" action={<Link to="/contact" className="btn btn-primary">Discuss your project</Link>}>
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = icons[service.icon] || Server
            return (
              <article key={service.title}>
                <Icon size={24} className="text-accent" aria-hidden="true" />
                <h3 className="mt-3 text-xl">{service.title}</h3>
                <p className="mt-2 text-muted">{service.description}</p>
                <p className="mt-3 text-base">{service.tags.join(', ')}</p>
              </article>
            )
          })}
        </div>
      </Section>
      <Section title="How a project runs">
        <ol className="divide-y divide-line border-y border-line">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-5 py-4 text-lg"><span className="w-4 font-semibold text-accent">{index + 1}</span>{step}</li>
          ))}
        </ol>
      </Section>
    </>
  )
}
