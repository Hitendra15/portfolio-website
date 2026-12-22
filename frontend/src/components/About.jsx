import { useProfile } from '../hooks/useProfile'
import Section from './Section'

export default function About({ title = 'About me', action }) {
  const { about } = useProfile()
  const paragraphs = (about || '').split(/\r?\n\s*\r?\n/).filter(Boolean)

  return (
    <Section id="about" title={title} action={action}>
      <div className="max-w-[66ch] space-y-5 text-lg">
        {paragraphs.map((text) => <p key={text}>{text}</p>)}
      </div>
    </Section>
  )
}
