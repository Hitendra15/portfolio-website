import Contact from '../components/Contact'
import PageIntro from '../components/PageIntro'

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Contact" description="Tell me about the role or project and how to reach you." />
      <Contact heading={false} />
    </>
  )
}
