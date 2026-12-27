import { useEffect, useRef, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { asset, section } from '../utils/links'

export const nav = [
  ['home', 'Home'], ['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['about', 'About'],
  ['education', 'Education'], ['certifications', 'Certifications'], ['contact', 'Contact'],
]
const ids = nav.map(([id]) => id)

export function Header({ onProject = false }) {
  const [open, setOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const seen = useActiveSection(ids)
  const active = onProject ? 'projects' : seen
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const wide = matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => { removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide) }
  }, [open])

  const links = (className) => nav.map(([id, label]) => (
    <li key={id}>
      <a href={section(id)} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined} className={className}>{label}</a>
    </li>
  ))

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ground/92 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">Skip to content</a>
      <div className="wrap flex h-[4.5rem] items-center gap-3">
        <a href={section('home')} aria-label={`${profile.initials}, ${profile.name}, home`} className="mr-auto grid size-11 place-items-center rounded-lg bg-accent text-lg font-extrabold tracking-tight text-accent-ink">{profile.initials}</a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex">
            {links('relative flex h-11 items-center px-2.5 text-[0.95rem] font-medium text-soft transition-colors hover:text-ink aria-[current]:text-ink after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-scan after:transition-transform aria-[current]:after:scale-x-100')}
          </ul>
        </nav>
        <button type="button" onClick={toggleTheme} aria-label={theme === 'light' ? 'Use dark theme' : 'Use light theme'} className="grid size-11 place-items-center rounded-lg text-soft transition-colors hover:bg-navy hover:text-ink">
          {theme === 'light' ? <Moon aria-hidden="true" className="size-5" /> : <Sun aria-hidden="true" className="size-5" />}
        </button>
        <a href={asset(profile.resume)} download className="btn btn-line min-h-11 px-4 text-[0.95rem]"><Download aria-hidden="true" className="size-4" />Resume</a>
        <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-lg text-ink hover:bg-navy lg:hidden">
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-ground lg:hidden">
        <ul className="wrap py-3">
          {links('flex min-h-13 items-center border-b border-line/60 text-xl font-semibold text-soft aria-[current]:text-ink')}
        </ul>
      </nav>
    </header>
  )
}
