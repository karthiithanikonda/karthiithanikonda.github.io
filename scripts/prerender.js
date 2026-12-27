// Turns the built app into one HTML file for each page, with its own title, description and preview data.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { profile, projects, render } from '../.ssr/entry-server.js'

const base = process.env.BASE_PATH || '/'
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = (process.env.SITE_URL || (vercel ? `https://${vercel}` : 'https://karthiithanikonda.github.io')).replace(/\/$/, '')
const site = origin + base
const template = readFileSync('dist/index.html', 'utf8')
const font = readdirSync('dist/assets').find((f) => f.endsWith('.woff2'))
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: site,
  image: `${site}images/karthik-800.webp`,
  description: profile.role,
  email: `mailto:${profile.email}`,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'RVR & JC College of Engineering' },
  address: { '@type': 'PostalAddress', addressLocality: 'Guntur', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' },
  knowsAbout: ['Machine learning', 'Computer vision', 'Python', 'React', 'Full-stack development'],
  sameAs: [profile.github, profile.linkedin],
}

const pages = [
  { path: '', title: `${profile.name}: AI/ML and full-stack developer, B.Tech student`, description: 'Portfolio of Karthik Thanikonda, third-year B.Tech student in AI and machine learning at RVR & JC College of Engineering. Deepfake detection, full-stack apps and resume.', data: person },
  ...projects.map((p) => ({ path: `projects/${p.slug}`, title: `${p.name}, a project by ${profile.name}`, description: p.summary })),
  { path: '404', title: `Page not found, ${profile.name}`, description: 'This page does not exist.', hidden: true },
]

for (const page of pages) {
  const url = site + (page.path ? `${page.path}/` : '')
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />`,
    `<meta name="description" content="${esc(page.description)}" />`,
    ...(page.hidden ? ['<meta name="robots" content="noindex" />'] : [
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="${page.path ? 'article' : 'website'}" />`,
      `<meta property="og:site_name" content="${esc(profile.name)}" />`,
      `<meta property="og:title" content="${esc(page.title)}" />`,
      `<meta property="og:description" content="${esc(page.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${site}og.png" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${esc(profile.name)}, portfolio" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
    ]),
    ...(page.data ? [`<script type="application/ld+json">${JSON.stringify(page.data).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ')
  const html = template
    .replace('<!--head-->', () => head)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-path="${page.path}">${render(page.path)}</div>`)
  const file = join('dist', page.path === '404' ? '404.html' : join(page.path, 'index.html'))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

const listed = pages.filter((p) => !p.hidden)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${site}${p.path ? `${p.path}/` : ''}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`)
rmSync('.ssr', { recursive: true })
console.log(`Wrote ${pages.length} pages for ${site}`)
