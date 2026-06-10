import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

window.addEventListener('scroll', ScrollTrigger.update, { passive: true })

window.__lenis = {
  scrollTo(target, options = {}) {
    const element = typeof target === 'string' ? document.querySelector(target) : target
    if (!element) return

    const offset = options.offset || 0
    const top = element.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  },
  stop() {},
  start() {},
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
