import About from '../components/About'
import Education from '../components/Education'
import PageIntro from '../components/PageIntro'
import ResumeLink from '../components/ResumeLink'
import Skills from '../components/Skills'

export default function AboutPage() {
  return (
    <>
      <PageIntro title="From PHP applications to Django backends" description="How I got here, how I approach backend work, and the tools I use." />
      <About title="My background" action={<ResumeLink />} />
      <Skills />
      <Education />
    </>
  )
}
