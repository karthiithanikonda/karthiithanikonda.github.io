import { renderToString } from 'react-dom/server'
import { App } from './App'

export { profile } from './data/profile'
export { projects } from './data/projects'
export const render = (path) => renderToString(<App path={path} />)
