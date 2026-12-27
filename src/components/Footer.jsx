import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { section } from '../utils/links'
import { nav } from './Header'
import { GitHubIcon, LinkedInIcon } from './TechIcon'

export const social = [
  ['GitHub', profile.github, GitHubIcon],
  ['LinkedIn', profile.linkedin, LinkedInIcon],
  ['Email', `mailto:${profile.email}`, Mail],
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy">
      <div className="wrap grid gap-8 py-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xl font-bold tracking-tight">{profile.name}</p>
          <p className="mt-1 max-w-md text-soft">{profile.role}</p>
        </div>
        <ul className="flex gap-1">
          {social.map(([label, href, Icon]) => (
            <li key={label}><a href={href} aria-label={label} className="grid size-11 place-items-center rounded-lg text-soft hover:bg-raised hover:text-ink"><Icon className="size-5" /></a></li>
          ))}
        </ul>
        <ul className="-mx-2 flex flex-wrap md:col-span-2">
          {nav.map(([id, label]) => <li key={id}><a href={section(id)} className="flex min-h-11 items-center px-2 text-soft hover:text-ink">{label}</a></li>)}
        </ul>
        <p className="text-sm text-soft md:col-span-2">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}</p>
      </div>
    </footer>
  )
}
