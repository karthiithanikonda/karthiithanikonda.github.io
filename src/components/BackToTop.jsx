import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(scrollY > innerHeight * 1.2)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  const go = () => {
    scrollTo({ top: 0 })
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  return (
    <button type="button" onClick={go} aria-label="Back to top" className={`fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full border border-line bg-raised text-ink shadow-lg transition-[opacity,visibility,translate] duration-200 hover:border-accent ${show ? '' : 'invisible translate-y-3 opacity-0'}`}>
      <ArrowUp aria-hidden="true" className="size-5" />
    </button>
  )
}
