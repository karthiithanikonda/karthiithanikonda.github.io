import { ArrowRight, ExternalLink } from 'lucide-react'
import { projectHref } from '../utils/links'
import { GitHubIcon } from './TechIcon'
import { HireHubArt } from './HireHubArt'
import { Picture } from './Picture'

export const ProjectVisual = ({ project, ...rest }) =>
  project.illustration ? <HireHubArt /> : <Picture {...project.image} {...rest} />

function Stack({ items }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {items.map((t) => <li key={t} className="rounded-md bg-raised px-2.5 py-1 text-sm font-medium text-ink ring-1 ring-line">{t}</li>)}
    </ul>
  )
}

function Actions({ project, main = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* The title is the real link of the card; this repeats it for the eye. */}
      <span aria-hidden="true" className={`btn ${main ? 'btn-main' : 'btn-line'}`}>View details<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
      {project.repo && <a href={project.repo} aria-label={`GitHub: ${project.name}`} className="btn btn-line relative z-10"><GitHubIcon />GitHub</a>}
      {project.live && <a href={project.live} aria-label={`Open site: ${project.name}`} className="btn btn-main relative z-10"><ExternalLink aria-hidden="true" className="size-4" />Open site</a>}
    </div>
  )
}

const Title = ({ project, className }) => (
  <h4 className={className}>
    <a href={projectHref(project.slug)} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-scan">{project.name}</a>
  </h4>
)

const Meta = ({ project }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-soft">
    <span>{project.category}</span>
    <span className="font-semibold text-good">{project.status}</span>
  </p>
)

/** The strongest project: it gets the full width and its test results. */
export function LeadCard({ project }) {
  return (
    <article className="card group relative grid overflow-hidden rounded-2xl border border-line bg-navy transition-colors hover:border-accent lg:grid-cols-[1.02fr_1fr]">
      <div className="flex flex-col gap-6 p-6 sm:p-9 lg:p-10">
        <Meta project={project} />
        <div>
          <Title project={project} className="text-[clamp(2rem,4vw,3.1rem)]" />
          <p className="mt-3 text-soft">{project.title}</p>
        </div>
        <p className="max-w-xl text-lg">{project.summary}</p>
        <dl className="grid grid-cols-3 gap-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm leading-snug text-soft">{m.label}</dt>
              <dd className="text-[clamp(1.6rem,3.6vw,2.6rem)] font-extrabold tracking-tight text-scan">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="max-w-xl border-l-2 border-scan pl-4"><p className="font-bold">{project.story.t}</p><p className="mt-1 text-soft">{project.story.d}</p></div>
        <Stack items={project.stack} />
        <div className="mt-auto"><Actions project={project} main /></div>
      </div>
      <div className="shot min-h-72 rounded-none border-0 lg:relative">
        <div className="h-full lg:absolute lg:inset-0 lg:pt-11 lg:pl-2"><div className="h-full overflow-hidden lg:rounded-tl-xl lg:border-t lg:border-l lg:border-line [&_img]:object-right-top"><Picture {...project.image} sizes="(min-width: 64rem) 640px, 100vw" /></div></div>
      </div>
    </article>
  )
}

export function ProjectCard({ project, large = false }) {
  return (
    <article className="card group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-navy transition-colors hover:border-accent">
      <div className={`shot relative rounded-none border-0 border-b aspect-[16/10] ${large ? '' : 'max-sm:hidden'}`}>
        <ProjectVisual project={project} sizes={large ? '(min-width: 48rem) 600px, 100vw' : '(min-width: 64rem) 400px, (min-width: 48rem) 50vw, 100vw'} />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Meta project={project} />
        <Title project={project} className={large ? 'text-3xl' : 'text-2xl'} />
        <p className={large ? 'text-lg' : ''}>{project.summary}</p>
        {project.result && <p className="font-bold text-scan">{project.result}</p>}
        <Stack items={project.stack} />
        <div className="mt-auto pt-2"><Actions project={project} /></div>
      </div>
    </article>
  )
}
