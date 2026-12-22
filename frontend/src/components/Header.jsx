import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { siteData } from '../data/siteData'
import { useProfile } from '../hooks/useProfile'
import { useTheme } from '../hooks/useTheme'
import ResumeLink from './ResumeLink'

const linkClass = ({ isActive }) =>
  `font-medium transition-colors ${isActive ? 'text-accent' : 'text-muted hover:text-ink'}`

export default function Header({ menuOpen, setMenuOpen }) {
  const { name } = useProfile()
  const { theme, toggle } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="shell flex h-[68px] items-center justify-between gap-4">
        <Link to="/" className="text-lg font-semibold tracking-tight">{name}</Link>

        <nav className="hidden items-center gap-7 text-base md:flex" aria-label="Main navigation">
          {siteData.navigation.map((item) => (
            <NavLink key={item.href} to={item.href} className={linkClass}>{item.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button type="button" className="icon-btn md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="border-t border-line md:hidden" aria-label="Mobile navigation">
          <div className="shell flex flex-col py-3">
            {siteData.navigation.map((item) => (
              <NavLink key={item.href} to={item.href} className={(state) => `${linkClass(state)} py-3`}>{item.label}</NavLink>
            ))}
            <div className="py-3"><ResumeLink /></div>
          </div>
        </nav>
      )}
    </header>
  )
}
