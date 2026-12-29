import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LoadingProvider } from './app/providers/loading.provider.tsx'
import { ToasterProvider } from './app/providers/toaster.provider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoadingProvider>
      <ToasterProvider>
        <App />
      </ToasterProvider>
    </LoadingProvider>
  </StrictMode>,
)
