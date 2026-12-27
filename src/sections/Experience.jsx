import { useState } from 'react'
import { FileText } from 'lucide-react'
import { Viewer } from '../components/Certificate'
import { hackathons, internship } from '../data/experience'
import { projectHref } from '../utils/links'

export function Experience() {
  const [open, setOpen] = useState(null)
  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line bg-navy">
      <div className="wrap">
        <h2 id="experience-title" className="h2 reveal">Experience</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <article className="rounded-2xl border border-line bg-raised p-6 sm:p-9">
            <p className="font-semibold text-good">{internship.dates}</p>
            <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.1rem)]">{internship.title}</h3>
            <p className="mt-1 text-lg font-semibold text-soft">{internship.company}</p>
            <p className="mt-4 text-lg">{internship.text}</p>
            <figure className="mt-6">
              <blockquote className="text-xl leading-snug font-semibold tracking-tight text-balance">“{internship.quote}”</blockquote>
              <figcaption className="mt-3 text-soft">{internship.by}</figcaption>
            </figure>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {internship.documents.map((d) => <li key={d.file}><button type="button" aria-haspopup="dialog" onClick={() => setOpen(d)} className="btn btn-line"><FileText aria-hidden="true" className="size-4" />{d.title}</button></li>)}
            </ul>
          </article>
          <div>
            <h3 className="text-2xl">Hackathons</h3>
            <ul className="mt-3 divide-y divide-line">
              {hackathons.map((h) => (
                <li key={h.title} className="py-5">
                  <p className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="text-lg font-bold">{h.title}</span><span className="font-semibold text-good">{h.time}</span></p>
                  <p className="mt-1.5 text-soft">{h.text}</p>
                  <a href={projectHref(h.project)} className="link inline-flex min-h-11 items-center font-semibold">See {h.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Viewer item={open} onClose={() => setOpen(null)} />
      </div>
    </section>
  )
}
