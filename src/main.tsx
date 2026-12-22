import { StrictMode } from 'react'
import '@fontsource-variable/hanken-grotesk/wght.css'
import '@fontsource-variable/hanken-grotesk/wght-italic.css'
import { createRoot } from 'react-dom/client'
import './styles/florilegium.css'
import './styles/page.css'
import './styles/ciber.css'
import './styles/fx.css'
import './styles/mosaico.css'
import './styles/mediakit.css'
import './styles/projetos.css'
import App from './App'

// com script: os elementos que entram com animação podem começar escondidos (sem script ficam visíveis)
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
