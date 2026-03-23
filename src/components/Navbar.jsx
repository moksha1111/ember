import { useState, useEffect } from 'react'
import { useTheme } from '../App'

const links = [
  { label: 'Menu',       href: '#menu' },
  { label: 'Story',      href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Reserve',    href: '#reservations' },
]

/* Sun / Moon inline SVGs */
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="2"  x2="12" y2="4"/>
    <line x1="12" y1="20" x2="12" y2="22"/>
    <line x1="4.22" y1="4.22"   x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="2"  y1="12" x2="4"  y2="12"/>
    <line x1="20" y1="12" x2="22" y2="12"/>
    <line x1="4.22" y1="19.78"  x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
)
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
)

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-cream/95 dark:bg-coal/95 backdrop-blur-sm border-b border-bark/10 dark:border-sand/10'
        : 'bg-transparent'
    }`}>
      <div className="max-w-[1400px] mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display font-semibold text-coal dark:text-cream text-2xl tracking-[0.12em]">EMBER</span>
          <span className="eyebrow text-bark dark:text-sand text-[0.52rem] mt-0.5">Fine Dining</span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className="font-body text-bark dark:text-sand text-[0.68rem] tracking-[0.18em] uppercase hover:text-coal dark:hover:text-cream transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: theme toggle + CTA */}
        <div className="flex items-center gap-5">
          {/* Toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 flex items-center ${
              dark ? 'bg-ember' : 'bg-bark/25'
            }`}
          >
            <span className={`absolute flex items-center justify-center w-5 h-5 rounded-full transition-all duration-300 shadow-sm ${
              dark
                ? 'left-[26px] bg-cream text-coal'
                : 'left-[2px] bg-cream text-coal'
            }`}>
              {dark ? <SunIcon /> : <MoonIcon />}
            </span>
          </button>

          {/* CTA */}
          <a
            href="#reservations"
            className="hidden md:inline-block font-body text-[0.65rem] tracking-[0.22em] uppercase border border-ember text-ember px-6 py-3 hover:bg-ember hover:text-cream transition-all duration-300"
          >
            Reserve
          </a>
        </div>
      </div>
    </nav>
  )
}
