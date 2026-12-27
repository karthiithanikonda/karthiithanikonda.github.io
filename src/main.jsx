import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles/index.css'

const root = document.getElementById('root')
const path = root.dataset.path

// A built page already holds its HTML. The development server starts empty.
if (path !== undefined) hydrateRoot(root, <App path={path} />)
else createRoot(root).render(<App path={location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/$/, '')} />)
