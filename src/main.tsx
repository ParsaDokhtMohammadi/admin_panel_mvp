import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Toaster } from 'sonner'

import './global.css'
import './config/i18n/i18n'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import App from './App.tsx'
import { seedDataIfEmpty } from './utils/seedData'

seedDataIfEmpty()
createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <LanguageProvider>
      <BrowserRouter>
        <App />
        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </LanguageProvider>
  </ThemeProvider>,
)
