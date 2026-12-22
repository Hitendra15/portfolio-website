import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { siteData } from './data/siteData'
import { ProfileProvider } from './hooks/useProfile'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ExperiencePage from './pages/ExperiencePage'
import ProjectsPage from './pages/ProjectsPage'
import ServicesPage from './pages/ServicesPage'

function HomePage() {
  return (
    <>
      <Hero />
      <About action={<Link to="/about" className="text-link">More about me <ArrowRight size={18} aria-hidden="true" /></Link>} />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  )
}

function NotFound() {
  return (
    <section className="shell section">
      <h1 className="text-3xl">Page not found</h1>
      <Link to="/" className="text-link mt-5">Go to the home page</Link>
    </section>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
    const page = siteData.navigation.find((item) => item.href === pathname.replace(/\/+$/, ''))
    document.title = page ? `${page.label} | Hitendra Marathe` : 'Hitendra Marathe | Python Django Backend Developer'
  }, [pathname])

  return (
    <ProfileProvider>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ProfileProvider>
  )
}
