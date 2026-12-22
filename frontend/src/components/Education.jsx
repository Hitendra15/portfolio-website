import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchEducation } from '../services/portfolioApi'
import Section from './Section'

export default function Education() {
  const { data: education } = useApiData(fetchEducation, siteData.education, 'education')
  return (
    <Section id="education" title="Education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-[1.375rem]">{education.degree}</h3>
        <p className="text-base text-muted">{education.period}</p>
      </div>
      <p className="mt-1 text-muted">{education.institute}</p>
    </Section>
  )
}
