import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchExperience } from '../services/portfolioApi'
import SectionHeading from './SectionHeading'

export default function ExperiencePreview() {
  const { data: experience } = useApiData(fetchExperience, siteData.experience, 'experience')

  return (
    <section id="experience" className="section-pad">
      <div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <SectionHeading eyebrow="Experience" title="Where I've worked." description="Business software for real teams, from PHP web applications to Django backend systems." />
          <Link to="/experience" className="link-arrow mt-6">View full experience <ArrowUpRight size={16} /></Link>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {experience.map((job) => (
            <article key={job.company} className="grid gap-3 py-8 sm:grid-cols-[170px_1fr] sm:gap-8">
              <p className="pt-1 text-sm font-semibold text-slate-500">{job.period}</p>
              <div>
                <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-950">{job.company}</h3>
                <p className="mt-1 text-sm font-bold text-blue-700">{job.role}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{job.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
