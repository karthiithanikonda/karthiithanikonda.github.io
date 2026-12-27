import { asset } from '../utils/links'

/** A project picture in two sizes. Pictures below the first screen load when they are needed. */
export function Picture({ src, w, h, alt, sizes = '100vw', eager = false }) {
  const file = asset(`images/projects/${src}`)
  const srcSet = w > 720 ? `${file}-720.webp 720w, ${file}.webp ${w}w` : undefined
  return <img src={`${file}.webp`} srcSet={srcSet} sizes={srcSet && sizes} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
}
