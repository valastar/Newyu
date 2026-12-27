import { createRoot } from 'react-dom/client'
import App from './app/App'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/600.css'
import '@fontsource/red-hat-mono/600.css'
import '@fontsource/material-symbols-outlined/400.css'
import './shared/styles.css'

createRoot(document.getElementById('root')!).render(<App />)