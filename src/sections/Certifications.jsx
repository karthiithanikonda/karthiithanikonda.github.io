import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Certificate, Viewer } from '../components/Certificate'
import { badge, certificateGroups } from '../data/certificates'
import { asset } from '../utils/links'

export function Certifications() {
  const [open, setOpen] = useState(null)
  const list = (g) => (
    <ul className={`mt-5 grid gap-4 md:grid-cols-2 ${g.items.length === 4 ? '' : 'xl:grid-cols-3'}`}>
      {g.items.map((c) => <li key={c.title}><Certificate item={c} onOpen={setOpen} /></li>)}
    </ul>
  )
  return (
    <section id="certifications" aria-labelledby="cert-title" className="section border-t border-line">
      <div className="wrap">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="reveal max-w-2xl">
            <h2 id="cert-title" className="h2">Certifications and achievements</h2>
            <p className="mt-4 text-lg text-soft">Select a certificate to see it in full.</p>
          </div>
          <div className="flex items-center gap-5 rounded-2xl bg-navy p-5 sm:max-w-md">
            <img src={asset('images/certificates/codechef-1000.webp')} width="720" height="720" loading="lazy" alt="CodeChef badge: 1000 problems solved, Diamond" className="w-24 shrink-0 rounded-xl sm:w-28" />
            <div><h3 className="text-xl">{badge.title}</h3><p className="mt-2 text-soft">{badge.text}</p></div>
          </div>
        </div>

        {certificateGroups.map((g) => g.folded ? (
          <details key={g.title} className="group mt-12 border-t border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 text-xl font-bold tracking-tight [&::-webkit-details-marker]:hidden">
              <ChevronDown aria-hidden="true" className="size-5 text-accent transition-transform group-open:rotate-180" />{g.items.length} more: {g.title.toLowerCase()}
            </summary>
            {list(g)}
          </details>
        ) : (
          <section key={g.title} aria-label={g.title} className="mt-12">
            <h3 className="text-2xl">{g.title}</h3>
            {g.note && <p className="mt-1.5 text-soft">{g.note}</p>}
            {list(g)}
          </section>
        ))}
        <Viewer item={open} onClose={() => setOpen(null)} />
      </div>
    </section>
  )
}
