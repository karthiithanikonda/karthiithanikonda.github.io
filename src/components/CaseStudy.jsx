/** Results by type of clip, and the numbers before and after an improvement. */
export function CaseStudy({ intro, bars, table, source }) {
  return (
    <>
      <p className="mt-4 text-lg">{intro}</p>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <ul className="space-y-6">
          {bars.map((b) => (
            <li key={b.label}>
              <div className="flex items-baseline justify-between gap-4">
                <p><span className="font-bold">{b.label}</span> <span className="whitespace-nowrap text-soft">{b.clips} clips</span></p>
                <p className="text-xl font-extrabold tabular-nums">{b.value}%</p>
              </div>
              <div aria-hidden="true" className="mt-1.5 h-3 rounded-r bg-raised"><div className="h-full rounded-r bg-scan" style={{ width: `${b.value}%` }} /></div>
              {b.note && <p className="mt-1.5 text-soft">{b.note}</p>}
            </li>
          ))}
        </ul>
        <div>
          <h3 className="text-xl">{table.title}</h3>
          <table className="mt-4 w-full text-left">
            <thead className="border-b border-line text-soft">
              <tr>{table.head.map((h, i) => <th key={h} scope="col" className={`py-2.5 font-medium ${i ? 'pl-4 text-right' : ''}`}>{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line border-b border-line">
              {table.rows.map(([name, before, now]) => (
                <tr key={name}><th scope="row" className="py-3 font-medium">{name}</th><td className="pl-4 text-right text-soft tabular-nums">{before}</td><td className="pl-4 text-right text-lg font-extrabold tabular-nums">{now}</td></tr>
              ))}
            </tbody>
          </table>
          <a href={source.href} className="link mt-5 inline-flex min-h-11 items-center font-semibold">{source.t}</a>
        </div>
      </div>
    </>
  )
}
