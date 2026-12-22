import Education from '../components/Education'
import Experience from '../components/Experience'
import PageIntro from '../components/PageIntro'

export default function ExperiencePage() {
  return (
    <>
      <PageIntro title="Experience" description="Business applications in production, first with PHP and now with Python and Django." />
      <Experience title="Work history" />
      <Education />
    </>
  )
}
