import { useEffect, useRef, useState } from 'react'
import { FileText, X } from 'lucide-react'
import { achievements, certificateGroups } from '../data/certificates'
import { asset, single } from '../utils/links'

const thumb = (file) => asset(`images/certificates/${file}-480.webp`)

function Certificate({ item, onOpen }) {
  const body = (
    <>
      <span className="aspect-[7/5] w-28 shrink-0 overflow-hidden rounded-md bg-white sm:w-32">
        {item.file ? <img src={thumb(item.file)} width="480" height={Math.round((480 * item.size[1]) / item.size[0])} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
          : <span className="grid h-full place-items-center bg-raised px-2 text-center text-sm font-semibold text-soft">{item.issuer}</span>}
      </span>
      <span className="min-w-0 leading-snug">
        <span className="block font-bold text-ink">{item.title}</span>
        <span className="mt-1 block text-[0.95rem] text-soft">{[item.issuer, item.date].filter(Boolean).join(', ')}</span>
        {item.detail && <span className="mt-1 block text-[0.95rem] text-soft">{item.detail}</span>}
        {item.result && <span className="mt-1 block font-bold text-good">{item.result}</span>}
      </span>
    </>
  )
  const box = 'flex h-full w-full items-center gap-4 rounded-xl border border-line p-3 text-left'
  return item.file
    ? <button type="button" onClick={() => onOpen(item)} aria-haspopup="dialog" className={`${box} transition-colors hover:border-accent hover:bg-navy`}>{body}</button>
    : <div className={box}>{body}</div>
}

function Viewer({ item, onClose }) {
  const ref = useRef(null)
  useEffect(() => { if (item) ref.current.showModal() }, [item])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="viewer-title" className="m-auto w-[min(100%-1.5rem,64rem)] rounded-2xl border border-line bg-ground p-0 text-ink backdrop:bg-black/75">
      {item && (
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-start gap-3">
            <div className="mr-auto"><h3 id="viewer-title" className="text-xl">{item.title}</h3><p className="mt-1 text-soft">{item.issuer}, {item.date}</p></div>
            {!single && <a href={asset(`certificates/${item.file}.pdf`)} className="btn btn-line min-h-11"><FileText aria-hidden="true" className="size-4" />PDF</a>}
            <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-navy"><X aria-hidden="true" /></button>
          </div>
          <img src={asset(`images/certificates/${item.file}.webp`)} width={item.size[0]} height={item.size[1]} alt={`Certificate: ${item.title}, ${item.issuer}`} className="mx-auto h-auto max-h-[72dvh] w-auto max-w-full rounded-lg bg-white object-contain" />
        </div>
      )}
    </dialog>
  )
}

export function Certifications() {
  const [open, setOpen] = useState(null)
  return (
    <section id="certifications" aria-labelledby="cert-title" className="section border-t border-line">
      <div className="wrap">
        <div className="reveal max-w-2xl">
          <h2 id="cert-title" className="h2">Certifications and achievements</h2>
          <p className="mt-4 text-lg text-soft">Select a certificate to see it in full.</p>
        </div>

        <ul className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr]">
          {achievements.map((a) => (
            <li key={a.title} className="flex items-center gap-5 rounded-2xl bg-navy p-5 sm:p-6">
              {a.badge && <img src={asset('images/certificates/codechef-1000.webp')} width="720" height="720" loading="lazy" alt="CodeChef badge: 1000 problems solved, Diamond" className="w-28 shrink-0 rounded-xl sm:w-36" />}
              <div><h3 className="text-xl">{a.title}</h3><p className="mt-2 text-soft">{a.text}</p></div>
            </li>
          ))}
        </ul>

        {certificateGroups.map((g) => (
          <section key={g.title} aria-label={g.title} className="mt-14">
            <h3 className="text-2xl">{g.title}</h3>
            {g.note && <p className="mt-1.5 text-soft">{g.note}</p>}
            <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {g.items.map((c) => <li key={c.title}><Certificate item={c} onOpen={setOpen} /></li>)}
            </ul>
          </section>
        ))}
        <Viewer item={open} onClose={() => setOpen(null)} />
      </div>
    </section>
  )
}
