import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App apiUrl='https://neubox.com/newsletter' source='local-dev' theme="light"/>
  </StrictMode>,
)
