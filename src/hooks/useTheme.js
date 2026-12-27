import { useEffect, useState } from 'react'

export function useTheme() {
  // The page is built as dark. The saved choice is read after loading, so both versions match.
  const [theme, setTheme] = useState('dark')
  useEffect(() => setTheme(document.documentElement.dataset.theme || 'dark'), [])
  const toggle = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#ffffff' : '#0a0d15')
    try { localStorage.setItem('theme', next) } catch { /* private mode: the choice lasts for this page */ }
    setTheme(next)
  }
  return [theme, toggle]
}
