import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './index.css'
import App from './App'

const root = document.getElementById('root')!
const app = <App initialPath={window.location.pathname} />
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
