import { siteData } from '../data/siteData'
import { useApiData } from '../hooks/useApiData'
import { fetchSkills } from '../services/portfolioApi'
import Section from './Section'
import SkillIcon from './SkillIcon'

export default function Skills() {
  const { data: groups } = useApiData(fetchSkills, siteData.skills, 'skills')

  return (
    <Section id="skills" title="Technical skills" description="Python and Django are my main tools. The rest supports the applications I build with them.">
      <dl className="divide-y divide-line border-y border-line">
        {groups.map((group) => (
          <div key={group.title} className="grid gap-3 py-6 sm:grid-cols-[180px_1fr] sm:gap-6">
            <dt className="font-semibold">{group.title}</dt>
            <dd className="flex flex-wrap gap-x-7 gap-y-3">
              {group.items.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-2.5"><SkillIcon name={skill} /> {skill}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
