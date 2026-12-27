import { ArrowDown, ArrowRight } from 'lucide-react'

/** The steps of a project from left to right, or from top to bottom on a small screen. */
export function Flow({ steps }) {
  return (
    <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
      {steps.map((nodes, i) => (
        <li key={i} className="flex flex-1 flex-col gap-2 lg:flex-row lg:items-center">
          {i > 0 && (
            <span aria-hidden="true" className="self-center text-scan">
              <ArrowDown className="size-5 lg:hidden" /><ArrowRight className="hidden size-5 lg:block" />
            </span>
          )}
          <div className={`grid flex-1 gap-2 self-stretch ${nodes.length > 1 ? 'grid-cols-2 lg:grid-cols-1' : ''}`}>
            {nodes.map((n) => (
              <div key={n.t} className="flex flex-col justify-center rounded-xl border border-line bg-raised p-4">
                <p className="font-bold leading-snug">{n.t}</p>
                <p className="mt-1 text-[0.95rem] leading-snug text-soft">{n.d}</p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}
