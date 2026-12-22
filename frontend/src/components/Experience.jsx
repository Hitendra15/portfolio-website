import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchExperience } from '../services/portfolioApi'
import Section from './Section'

export default function Experience({ title = 'Professional experience' }) {
  const { data: jobs } = useApiData(fetchExperience, siteData.experience, 'experience')

  return (
    <Section id="experience" title={title}>
      <div className="space-y-12">
        {jobs.map((job) => (
          <article key={`${job.company}-${job.period}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-[1.375rem]">{job.company}</h3>
              <p className="text-base text-muted">{job.period}</p>
            </div>
            <p className="mt-1 font-medium text-accent">{job.role}{job.location && <span className="font-normal text-muted">, {job.location}</span>}</p>
            <p className="mt-4 max-w-[66ch]">{job.description}</p>
            <ul className="bullets mt-4 max-w-[68ch]">{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="mt-5 text-base text-muted"><span className="font-medium text-ink">Built with</span> {job.stack.join(', ')}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
