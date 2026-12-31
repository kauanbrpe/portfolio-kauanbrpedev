import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Só baixa a página do projeto quando ela é aberta
const Apresentacao = lazy(() => import('./core-components/apresentacao.tsx'))

const PROJETOS = ['romeuconnect']
const slug = location.pathname.match(/^\/projetos\/([\w-]+)\/?$/)?.[1]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      {slug && PROJETOS.includes(slug) ? <Suspense><Apresentacao slug={slug} /></Suspense> : <App />}
  </StrictMode>,
)
