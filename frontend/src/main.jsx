import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { preloadPage } from './lazyPages'

// بعد كل رفع جديد أسماء الملفات بتتغير: لو الصفحة مفتوحة من قبل الرفع، نحمّل النسخة الجديدة مرة واحدة
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem('maharty-reload')) || 0
  if (Date.now() - last < 10000) return
  sessionStorage.setItem('maharty-reload', String(Date.now()))
  event.preventDefault()
  window.location.reload()
})

// الصفحة المفتوحة بتكون جاهزة قبل أول رسم، فالزائر يشوف محتواها على طول بدل شاشة التحميل
preloadPage(window.location.pathname).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
})
