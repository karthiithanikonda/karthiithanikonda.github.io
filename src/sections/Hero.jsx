import { ArrowRight, Download } from 'lucide-react'
import { social } from '../components/Footer'
import { facts, profile } from '../data/profile'
import { asset, projectHref, section } from '../utils/links'

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title">
      <div className="wrap grid items-center gap-5 pt-6 pb-10 sm:pt-12 lg:min-h-[calc(100svh-13.5rem)] lg:py-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div className="enter lg:order-1">
          <p className="flex items-center gap-2.5 font-semibold text-good"><span aria-hidden="true" className="size-2.5 rounded-full bg-good" />{profile.availability}</p>
          <h1 id="home-title" className="mt-4 text-[clamp(2.9rem,8vw,6rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">{profile.name}</h1>
          <p className="mt-5 text-[clamp(1.3rem,2.4vw,1.75rem)] leading-snug font-semibold tracking-tight text-balance">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-lg text-soft">{profile.intro}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-semibold max-sm:hidden">
            {profile.roles.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={section('projects')} className="btn btn-main">View my projects<ArrowRight aria-hidden="true" className="size-4" /></a>
            <a href={asset(profile.resume)} download className="btn btn-line"><Download aria-hidden="true" className="size-4" />Download resume</a>
            <ul className="flex">
              {social.map(([label, href, Icon]) => (
                <li key={label}><a href={href} aria-label={label} className="grid size-12 place-items-center rounded-lg text-soft transition-colors hover:bg-navy hover:text-ink"><Icon className="size-5.5" /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <figure className="max-lg:order-first w-full lg:ml-auto max-w-[8rem] sm:max-w-[13rem] lg:order-2 lg:max-w-[clamp(20rem,calc((100svh-19rem)*0.8),32rem)]">
          <div className="portrait relative aspect-[4/5] overflow-hidden rounded-2xl">
            <img src={asset('images/karthik-800.webp')} srcSet={`${asset('images/karthik-480.webp')} 480w, ${asset('images/karthik-800.webp')} 800w`} sizes="(min-width: 64rem) 500px, 20rem" width="800" height="1000" alt="Karthik Thanikonda in a navy suit, white shirt and burgundy tie" fetchPriority="high" className="absolute inset-0 h-full w-full" />
            {/* Position and size in percent, exactly as face_detection.py returned them for this photo */}
            <div aria-hidden="true" className="scanbox lock max-sm:[--l:12px] max-sm:[--w:2px]" style={{ left: '23.2%', top: '19.5%', width: '56.8%', height: '45.4%' }} />
          </div>
          <figcaption className="mt-3 max-lg:hidden text-[0.95rem] text-soft">1 face found, by <a className="link" href={projectHref('face-detection')}>my own OpenCV script</a></figcaption>
        </figure>
      </div>
      <div className="border-y border-line bg-navy">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-7 py-8 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.value} className="relative flex flex-col-reverse justify-end">
              <dt className="mt-1 leading-snug text-soft"><a href={f.to ? projectHref(f.to) : section(f.section)} className="inline-block min-h-6 after:absolute after:-inset-2 after:rounded-lg hover:text-ink">{f.label}</a></dt>
              <dd className="text-3xl font-extrabold tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
