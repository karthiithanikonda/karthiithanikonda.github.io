import { asset } from '../utils/links'

/** A short screen recording. It loads only when the visitor presses play. */
export function Demo({ file, title, steps, note }) {
  const src = asset(`videos/${file}`)
  return (
    <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
      <figure>
        <video controls muted playsInline preload="none" poster={`${src}.webp`} width="1280" height="800" aria-label={title} className="shot h-auto w-full"><source src={`${src}.mp4`} type="video/mp4" /></video>
        <figcaption className="mt-3 text-soft">{note}</figcaption>
      </figure>
      <ol className="list-decimal space-y-3 pl-6 text-lg marker:font-bold marker:text-scan">
        {steps.map((s) => <li key={s} className="pl-1.5">{s}</li>)}
      </ol>
    </div>
  )
}
