import { ArrowLeft, ArrowRight, Check, CircleDashed, ExternalLink, TriangleAlert } from 'lucide-react'
import { CaseStudy } from '../components/CaseStudy'
import { Demo } from '../components/Demo'
import { Flow } from '../components/Flow'
import { Picture } from '../components/Picture'
import { ProjectVisual } from '../components/ProjectCards'
import { GitHubIcon } from '../components/TechIcon'
import { projects } from '../data/projects'
import { projectHref, section } from '../utils/links'

const states = {
  done: { label: 'Working', Icon: Check, color: 'text-good' },
  partial: { label: 'Partly done or limited', Icon: TriangleAlert, color: 'text-warn' },
  planned: { label: 'Planned', Icon: CircleDashed, color: 'text-soft' },
}

const Block = ({ title, children, className = '' }) => (
  <section className={className}><h2 className="text-[clamp(1.6rem,3vw,2.2rem)]">{title}</h2>{children}</section>
)

export function ProjectPage({ project: p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <article>
      <header className="border-b border-line bg-navy">
        <div className="wrap pt-6 pb-12 sm:pb-16">
          <a href={section('projects')} className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 font-semibold text-soft hover:text-ink"><ArrowLeft aria-hidden="true" className="size-4" />All projects</a>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <div className="enter">
              <h1 className="text-[clamp(2.6rem,7vw,4.5rem)] leading-none font-extrabold tracking-[-0.04em]">{p.name}</h1>
              <p className="mt-4 text-xl font-semibold tracking-tight text-balance text-soft">{p.title}</p>
              <p className="mt-5 max-w-2xl text-lg">{p.summary}</p>
            </div>
            <div>
              <p className="text-soft">{p.category}</p>
              <p className="mt-0.5 font-bold text-good">{p.status}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {p.live && <a href={p.live} className="btn btn-main"><ExternalLink aria-hidden="true" className="size-4" />Open the site</a>}
                {p.repo ? <a href={p.repo} className={`btn ${p.live ? 'btn-line' : 'btn-main'}`}><GitHubIcon />View the code</a> : <p className="text-soft">{p.noRepo}</p>}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap space-y-16 py-14 sm:space-y-24 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
          <Block title="The problem"><p className="mt-4 text-lg">{p.problem}</p></Block>
          <Block title="The solution"><p className="mt-4 text-lg">{p.solution}</p></Block>
        </div>

        {p.metrics.length > 0 && (
          <Block title="Results">
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-14">
              {p.metrics.map((m) => (
                <div key={m.label} className="flex max-w-56 flex-col-reverse justify-end"><dt className="text-soft">{m.label}</dt><dd className="text-5xl font-extrabold tracking-tight text-scan">{m.value}</dd></div>
              ))}
            </dl>
            {p.metricsNote && <p className="mt-6 max-w-3xl">{p.metricsNote}</p>}
          </Block>
        )}

        {p.demo && <Block title={p.demo.title}><Demo {...p.demo} /></Block>}

        <figure>
          <div className={`mx-auto ${p.phone ? 'grid items-center gap-6 md:grid-cols-[1fr_15rem]' : p.image && p.image.w / p.image.h < 1.25 ? 'max-w-4xl' : ''}`}>
            <div className={`shot ${p.illustration ? 'aspect-[16/10]' : ''}`}><ProjectVisual project={p} eager sizes="(min-width: 80rem) 1200px, 100vw" /></div>
            {p.phone && <div className="shot mx-auto max-w-60"><Picture {...p.phone} /></div>}
          </div>
          {p.imageNote && <figcaption className="mt-3 text-soft">{p.imageNote}</figcaption>}
        </figure>

        {p.study && <Block title={p.study.title}><CaseStudy {...p.study} /></Block>}

        <Block title="How it works">
          <div className="mt-6"><Flow steps={p.flow} /></div>
          {p.flowNote && <p className="mt-4 text-soft">{p.flowNote}</p>}
        </Block>

        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Block title="What works, and what does not yet">
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {p.features.map((f) => {
                const { label, Icon, color } = states[f.s]
                return (
                  <li key={f.t} className="flex gap-4 py-4">
                    <Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${color}`} />
                    <div><p className="text-lg leading-snug">{f.t}</p><p className={`mt-0.5 text-[0.95rem] font-semibold ${color}`}>{label}</p></div>
                  </li>
                )
              })}
            </ul>
          </Block>
          <div className="space-y-10">
            <Block title="My part"><p className="mt-4 text-lg">{p.role}</p></Block>
            <Block title="Built with">
              <ul className="mt-4 flex flex-wrap gap-2">{p.allStack.map((t) => <li key={t} className="rounded-md bg-navy px-3 py-1.5 font-medium ring-1 ring-line">{t}</li>)}</ul>
            </Block>
          </div>
        </div>

        <Block title={p.challenges.length ? 'Challenges and what I learned' : 'What I learned'}>
          <div className={`mt-6 grid gap-6 ${p.challenges.length ? 'md:grid-cols-2' : ''}`}>
            {p.challenges.map((c) => <div key={c.t} className="rounded-2xl bg-navy p-6 sm:p-8"><h3 className="text-xl">{c.t}</h3><p className="mt-3">{c.d}</p></div>)}
            <p className={`text-2xl leading-snug font-semibold tracking-tight text-balance ${p.challenges.length % 2 === 0 ? 'max-w-3xl md:col-span-2' : 'self-center md:px-4'}`}>{p.learned}</p>
          </div>
        </Block>

        {p.gallery.length > 0 && (
          <Block title="More screens">
            <div className={`mt-6 grid items-end gap-6 ${p.gallery.length > 1 ? 'md:grid-cols-2' : 'max-w-4xl'}`}>
              {p.gallery.map((g) => <figure key={g.src} className="first:nth-last-3:md:col-span-2"><div className="shot"><Picture src={g.src} w={g.w} h={g.h} alt={g.alt} sizes="(min-width: 48rem) 600px, 100vw" /></div><figcaption className="mt-2.5 text-soft">{g.c}</figcaption></figure>)}
            </div>
          </Block>
        )}
      </div>

      <a href={projectHref(next.slug)} className="group block border-t border-line bg-navy transition-colors hover:bg-raised">
        <span className="wrap flex items-center justify-between gap-6 py-12"><span><span className="block text-soft">Next project</span><span className="mt-1 block text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-tight">{next.name}</span></span><ArrowRight aria-hidden="true" className="size-8 shrink-0 text-accent transition-transform group-hover:translate-x-2" /></span>
      </a>
    </article>
  )
}
