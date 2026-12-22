import { useProfile } from '../hooks/useProfile'
import ResumeLink from './ResumeLink'

export default function Footer() {
  const { name, github, linkedin } = useProfile()
  const link = 'hover:text-accent'
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col justify-between gap-4 py-8 text-base text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {name}</p>
        <div className="flex gap-6">
          {github && <a href={github} target="_blank" rel="noreferrer" className={link}>GitHub</a>}
          {linkedin && <a href={linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn</a>}
          <ResumeLink className={link} icon={false}>Resume</ResumeLink>
        </div>
      </div>
    </footer>
  )
}
