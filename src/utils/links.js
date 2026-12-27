const base = import.meta.env.BASE_URL
// The single-page preview has no server paths, so it uses #names instead.
export const single = import.meta.env.VITE_SINGLE === '1'

export const asset = (path) => base + path
export const section = (id) => (single ? `#${id}` : `${base}#${id}`)
export const projectHref = (slug) => (single ? `#${slug}` : `${base}projects/${slug}/`)
