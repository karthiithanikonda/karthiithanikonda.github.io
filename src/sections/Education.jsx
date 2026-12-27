import { earlier, education, journey } from '../data/education'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-line bg-navy">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="education-title" className="h2 reveal">Education</h2>
          <div className="mt-8 rounded-2xl border border-line bg-raised p-6 sm:p-8">
            <h3 className="text-2xl">{education.degree}</h3>
            <p className="mt-1.5 text-lg font-semibold text-accent">{education.specialization}</p>
            <p className="mt-5 text-lg">{education.college}</p>
            <p className="text-soft">{education.place}</p>
            <dl className="mt-6 grid gap-5 border-t border-line pt-6 sm:grid-cols-[auto_1fr] sm:gap-10">
              <div><dt className="text-soft">CGPA</dt><dd className="text-3xl font-extrabold tracking-tight">{education.cgpa}</dd></div>
              <div><dt className="text-soft">Duration</dt><dd className="mt-1.5 text-lg font-semibold">{education.dates}</dd></div>
            </dl>
          </div>
          <ul className="mt-6 divide-y divide-line">
            {earlier.map((e) => (
              <li key={e.title} className="flex flex-wrap justify-between gap-x-6 py-4">
                <div><p className="font-bold">{e.title}</p><p className="text-soft">{e.place}</p></div>
                <p className="text-soft">{e.dates}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="h2 reveal">How I got here</h2>
          <ol className="relative mt-8 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-0.5 before:bg-line">
            {journey.map((j) => (
              <li key={j.title} className="relative pl-9">
                <span aria-hidden="true" className="absolute top-1.5 left-0 size-3 rounded-full bg-scan ring-4 ring-navy" />
                <p className="text-[0.95rem] font-semibold text-soft">{j.when}</p>
                <h3 className="mt-1 text-xl">{j.title}</h3>
                <p className="mt-1.5 text-soft">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
