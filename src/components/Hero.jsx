import { Code02, Menu05, XClose, ArrowRight, Terminal, Stars01, Send01, Cursor03 } from '@untitledui/icons'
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
            <Code02 size={30} />
            CodeFlow
          </a>
          <button type="button" ref={toggle} className="hero-menu-toggle" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="hero-navigation" aria-label="Toggle navigation">
            {open ? <XClose size={22} /> : <Menu05 size={22} />}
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
            <a href="#pricing">Get started <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="hero-prompts">
          <a href="#debugging">
            <Terminal size={18} />
            Find this bug
            <Stars01 size={18} />
          </a>
          <a href="#review">Review my changes
            <Send01 size={18} />
          </a>
        </div>
        <span className="hero-cursor" aria-hidden="true">
          <Cursor03 size={23} />
          <span><Stars01 size={15} /> CodeFlow AI</span>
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
