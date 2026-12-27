/** Illustration for a concept that has no screenshots: three local jobs around one person. */
const jobs = [
  { x: 470, y: 118, km: '1 km', title: 'Shop assistant' },
  { x: 170, y: 150, km: '2 km', title: 'Software intern' },
  { x: 560, y: 350, km: '3 km', title: 'Delivery partner' },
]

export function HireHubArt() {
  return (
    <svg viewBox="0 0 800 500" role="img" aria-label="Illustration: a person on a simple map with three jobs 1, 2 and 3 kilometres away" className="block h-full w-full">
      <rect width="800" height="500" style={{ fill: 'var(--panel-to)' }} />
      <g style={{ stroke: 'var(--line)' }} fill="none" strokeWidth="14" strokeLinecap="round">
        <path d="M-20 420C140 380 220 300 360 280S640 210 830 90" />
        <path d="M250-20c20 130 60 210 110 300s70 150 60 250M620-20c-10 120-40 200 10 290s120 140 200 170" />
      </g>
      <g fill="none" style={{ stroke: 'var(--accent)' }} strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round">
        <circle cx="360" cy="280" r="110" /><circle cx="360" cy="280" r="190" /><circle cx="360" cy="280" r="270" />
      </g>
      <circle cx="360" cy="280" r="30" style={{ fill: 'var(--accent)' }} />
      <circle cx="360" cy="272" r="9" style={{ fill: 'var(--accent-ink)' }} />
      <path d="M344 295a16 13 0 0 1 32 0z" style={{ fill: 'var(--accent-ink)' }} />
      {jobs.map((j) => (
        <g key={j.title} transform={`translate(${j.x} ${j.y})`}>
          <rect x="-14" y="-34" width="206" height="68" rx="12" style={{ fill: 'var(--raised)', stroke: 'var(--line)' }} />
          <circle cx="14" cy="0" r="9" style={{ fill: 'var(--scan)' }} />
          <text x="36" y="-5" fontSize="18" fontWeight="700" style={{ fill: 'var(--ink)' }}>{j.title}</text>
          <text x="36" y="18" fontSize="16" style={{ fill: 'var(--soft)' }}>{j.km} away</text>
        </g>
      ))}
    </svg>
  )
}
