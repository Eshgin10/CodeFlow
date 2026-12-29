import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const stack = [
  ['github', 'GitHub'], ['react', 'React'], ['python', 'Python'],
  ['nodedotjs', 'Node.js'], ['docker', 'Docker']
]

export default function Hero() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const close = () => setOpen(false)
  useEffect(() => {
    const mobile = matchMedia('(max-width: 800px)')
    const reset = () => setOpen(false)
    mobile.addEventListener('change', reset)
    return () => mobile.removeEventListener('change', reset)
  }, [])
  return (
    <section id="home" className="hero">
      <div className="hero-sky">
        <header className="hero-header" onKeyDown={event => {
          if (open && event.key === 'Escape') {
            close()
            toggle.current.focus()
          }
        }}>
          <a className="hero-brand" href="#home" onClick={close}>
            <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 8L2 16l8 8m12-16 8 8-8 8M19 4l-6 24"/>
            </svg>
            CodeFlow
          </a>
          <button type="button" ref={toggle} className="hero-menu-toggle" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="hero-navigation" aria-label="Toggle navigation">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={open ? 'M5 5L19 19M5 19L19 5' : 'M2 8H22M2 16H22'} />
            </svg>
          </button>
          <nav id="hero-navigation" className={'hero-menu' + (open ? ' open' : '')} onClick={close}>
            <a href="#features">Features</a>
            <a href="#benefits">Benefits</a>
            <a href="#cases">Case studies</a>
            <a href="#about">Testimonials</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <a className="hero-start" href="#pricing" onClick={close}>Get started</a>
        </header>
        <div className="hero-main-container">
          <div className="guide-slot" aria-hidden="true" />
          <h1>An AI teammate<br />that knows your code</h1>
          <p>Debug, refactor, and document your work with an assistant that understands your codebase.</p>
          <div className="hero-actions">
            <a href="#features">Explore features</a>
            <a href="#pricing">Get started <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 10H17M11 4L17 10L11 16"/></svg></a>
          </div>
        </div>
        <div className="hero-prompts">
          <a href="#debugging">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 5l7 7-7 7m9-1h9"/></svg>
            Find this bug
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 3Q10 13 1 13Q10 13 10 23Q11 13 20 13Q11 13 10 3M19 0Q19 5 14 5Q19 5 19 10Q19 5 24 5Q19 5 19 0"/></svg>
          </a>
          <a href="#review">Review my changes
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M2 10L22 2L14 22L10 14Z M10 14L22 2"/></svg>
          </a>
        </div>
        <span className="hero-cursor" aria-hidden="true">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path d="M2 2L22 11L13 14L10 23Z"/></svg>
          <span>✦ CodeFlow AI</span>
        </span>
      </div>
      <div className="hero-stack">
        <p>Built for your development stack</p>
        <ul>{stack.map(([icon,name]) =>
          <li key={icon}><svg viewBox="0 0 24 24" aria-hidden="true"><use href={import.meta.env.BASE_URL + 'stack.svg#' + icon} /></svg>{name}</li>
        )}</ul>
      </div>
    </section>
  )
}
