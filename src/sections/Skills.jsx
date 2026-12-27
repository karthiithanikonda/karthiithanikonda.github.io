import { TechIcon } from '../components/TechIcon'
import { coursework, skillGroups } from '../data/skills'

function Row({ title, text, children }) {
  return (
    <div className="grid gap-5 border-t border-line py-8 lg:grid-cols-[19rem_1fr] lg:gap-12">
      <div>
        <h3 className="text-xl">{title}</h3>
        <p className="mt-2 text-soft">{text}</p>
      </div>
      {children}
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line">
      <div className="wrap">
        <div className="reveal mb-12 max-w-2xl">
          <h2 id="skills-title" className="h2">Technical skills</h2>
          <p className="mt-4 text-lg text-soft">No percentages. Each skill says where I used or studied it, so you can check it in the code.</p>
        </div>
        {skillGroups.map((g) => (
          <Row key={g.title} title={g.title} text={g.text}>
            <ul className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2 sm:gap-y-6 xl:grid-cols-3">
              {g.items.map((s) => (
                <li key={s.name} className="flex gap-4">
                  <span className="grid size-11 shrink-0 sm:size-12 place-items-center rounded-xl border border-line bg-navy text-accent"><TechIcon name={s.icon} /></span>
                  <div className="leading-snug">
                    <p className="font-bold">{s.name}</p>
                    <p className="mt-0.5 text-[0.95rem] text-soft">{s.used}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Row>
        ))}
        <Row title="Computer science fundamentals" text="Coursework that I rely on in projects.">
          <ul className="grid content-start gap-x-6 gap-y-2.5 text-lg font-semibold sm:grid-cols-2">
            {coursework.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Row>
      </div>
    </section>
  )
}
