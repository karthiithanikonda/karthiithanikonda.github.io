import { useEffect, useState } from 'react'

/** The id of the section that is at the upper part of the screen. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    )
    sections.forEach((s) => watch.observe(s))
    return () => watch.disconnect()
  }, [ids])
  return active
}
