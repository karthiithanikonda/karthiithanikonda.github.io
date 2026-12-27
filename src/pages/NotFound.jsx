import { section } from '../utils/links'

export const NotFound = () => (
  <section className="wrap py-28 sm:py-40">
    <h1 className="h2">No page found at this address</h1>
    <p className="mt-4 max-w-lg text-lg text-soft">The link may be old or have a typing mistake.</p>
    <div className="mt-8 flex flex-wrap gap-3"><a href={section('home')} className="btn btn-main">Go to the home page</a><a href={section('projects')} className="btn btn-line">See the projects</a></div>
  </section>
)
