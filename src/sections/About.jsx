import { about } from '../data/profile'
import { section } from '../utils/links'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="reveal">
          <h2 id="about-title" className="h2">About me</h2>
          <p className="mt-6 text-2xl leading-snug font-semibold tracking-tight">{about.lead}</p>
        </div>
        <div className="reveal max-w-2xl space-y-5 text-lg">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="rounded-2xl bg-navy p-6 sm:p-7">
            <h3 className="text-xl">{about.lookingFor.title}</h3>
            <p className="mt-2 text-soft">{about.lookingFor.text}</p>
            <a href={section('contact')} className="link mt-3 inline-flex min-h-11 items-center font-semibold">Contact me</a>
          </div>
        </div>
      </div>
    </section>
  )
}
