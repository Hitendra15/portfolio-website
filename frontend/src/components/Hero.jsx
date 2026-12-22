import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProfile } from '../hooks/useProfile'
import ResumeLink from './ResumeLink'

export default function Hero() {
  const profile = useProfile()

  return (
    <section className="hero border-b border-line">
      <div className="shell grid items-center gap-12 py-14 md:grid-cols-[1fr_320px] md:gap-16 md:py-24 lg:grid-cols-[1fr_360px]">
        <div>
          <h1 className="text-[2.25rem] leading-[1.12] md:text-[2.875rem] lg:text-[3.25rem]">
            Hi, I'm {profile.name}, a <span className="text-accent">{profile.role}</span>.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg text-muted md:text-xl md:leading-relaxed">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ResumeLink className="btn btn-primary" />
            <Link to="/projects" className="btn bg-bg">View projects <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" className="text-link"><Github size={18} aria-hidden="true" /> GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>}
          </div>
        </div>

        {profile.photo && (
          <figure className="w-full max-w-[320px] md:max-w-none">
            <img src={profile.photo} alt={profile.name} width="565" height="650" className="block h-auto w-full rounded-2xl border border-line object-cover" />
            <figcaption className="mt-4 text-base text-muted">
              {[profile.location, profile.experience && `${profile.experience} of experience`].filter(Boolean).join('. ')}
              {profile.availability && <span className="block font-medium text-accent">{profile.availability}</span>}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
