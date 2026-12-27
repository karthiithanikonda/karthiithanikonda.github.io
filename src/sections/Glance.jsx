import { ArrowRight, Check, Copy, Mail } from 'lucide-react'
import { glance, profile } from '../data/profile'
import { useCopy } from '../hooks/useCopy'
import { projectHref } from '../utils/links'

const subject = encodeURIComponent('Internship opportunity')

export function Glance() {
  const [copied, copy] = useCopy(glance.copy, 'Copying is blocked in this browser')
  return (
    <section aria-labelledby="glance-title" className="py-14 sm:py-20">
      <div className="wrap grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h2 id="glance-title" className="text-[clamp(1.6rem,3vw,2.2rem)]">The short version for recruiters</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {glance.rows.map((r) => (
              <div key={r.t} className="py-3.5 sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4"><dt className="text-soft">{r.t}</dt><dd className="font-semibold">{r.d}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}?subject=${subject}`} className="btn btn-main"><Mail aria-hidden="true" className="size-4" />Email me</a>
            <button type="button" onClick={copy} className="btn btn-line">{copied === 'Copied' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}Copy this summary</button>
            <span role="status" className="text-soft">{copied}</span>
          </div>
        </div>
        <div>
          <h3 className="text-xl lg:mt-2.5">Only have a minute? See these two</h3>
          <ul className="mt-6 space-y-3">
            {glance.see.map((s) => (
              <li key={s.to}>
                <a href={projectHref(s.to)} className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-navy p-5 transition-colors hover:border-accent">
                  <span><span className="block text-lg font-bold">{s.t}</span><span className="block text-soft">{s.d}</span></span>
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
