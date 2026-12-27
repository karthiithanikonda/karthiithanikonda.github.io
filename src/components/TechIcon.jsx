import {
  siPython, siOpenjdk, siCplusplus, siJavascript, siTypescript, siScikitlearn, siPytorch, siOpencv, siNumpy, siPandas,
  siReact, siHtml5, siCss, siNodedotjs, siFastapi, siFlask, siPostgresql, siSqlite, siGit, siGithub, siJupyter, siGooglecolab,
} from 'simple-icons'
import { ChartLine, Code2, Database } from 'lucide-react'

const brand = {
  python: siPython, java: siOpenjdk, cplusplus: siCplusplus, javascript: siJavascript, typescript: siTypescript,
  scikitlearn: siScikitlearn, pytorch: siPytorch, opencv: siOpencv, numpy: siNumpy, pandas: siPandas, react: siReact,
  html5: siHtml5, css: siCss, nodejs: siNodedotjs, fastapi: siFastapi, flask: siFlask, postgresql: siPostgresql,
  sqlite: siSqlite, git: siGit, github: siGithub, jupyter: siJupyter, colab: siGooglecolab,
}
const general = { chart: ChartLine, code: Code2, database: Database }

export function TechIcon({ name, className = 'size-6' }) {
  const General = general[name]
  if (General) return <General aria-hidden="true" className={className} strokeWidth={1.75} />
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}><path d={brand[name].path} /></svg>
}

export const GitHubIcon = ({ className = 'size-5' }) => <TechIcon name="github" className={className} />

export const LinkedInIcon = ({ className = 'size-5' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1.6 7.6v8.8h2.8V9.6H5.6ZM7 5.4a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Zm3.3 4.2v8.8h2.8v-4.7c0-1.3.6-2 1.6-2s1.4.7 1.4 2v4.7h2.8v-5.3c0-2.500-1.300-3.700-3.200-3.700-1.200 0-2.100.5-2.700 1.400V9.6h-2.700Z" />
  </svg>
)
