import { useState } from 'react'

/** Copies a text and gives a short message for the visitor, which disappears again. */
export function useCopy(text, failed) {
  const [message, setMessage] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setMessage('Copied') } catch { setMessage(failed) }
    setTimeout(() => setMessage(''), 2500)
  }
  return [message, copy]
}
