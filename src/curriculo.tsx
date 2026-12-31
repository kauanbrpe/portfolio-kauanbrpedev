import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Curriculo from './core-components/curriculo.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <Curriculo />
  </StrictMode>,
)
