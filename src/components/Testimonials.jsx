import { createElement, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Atom01, Waves, Sun, Compass, LayersThree01, Triangle, Stars01, Cube01 } from '@untitledui/icons'
import './Testimonials.css'

const teams = [
  ['Orbit', Atom01, 'Cut our PR review time by 60%.'],
  ['Flowly', Waves, 'Finally, AI that understands our codebase.'],
  ['Lumen', Sun, 'Docs stay up to date automatically.'],
  ['Northwind', Compass, 'Debugging across services is a breeze.'],
  ['Kano', LayersThree01, 'The suggestions feel human and contextual.'],
  ['Alto', Triangle, 'Onboarded juniors 2x faster.'],
  ['Nova', Stars01, 'Beautiful developer UX.'],
  ['Arcadia', Cube01, 'Code reviews are much more consistent.']
]

export default function Testimonials() {
  const track = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const row = track.current
    const update = () => {
      const end = row.scrollWidth - row.clientWidth
      setProgress(row.scrollLeft <= 1 ? 0 : row.scrollLeft >= end - 1 ? 1 : row.scrollLeft / end)
    }
    const observer = new ResizeObserver(update)
    observer.observe(row)
    row.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      row.removeEventListener('scroll', update)
    }
  }, [])

  function move(direction) {
    const row = track.current
    const [first, second] = row.children
    row.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) })
  }

  return (
    <section id="about" className="t-section" aria-labelledby="team-title">
      <h2 id="team-title">Testimonials</h2>
      <div className="t-track" id="team-quotes" ref={track} tabIndex={0} role="group" aria-label="Quotes from engineering teams">
        {teams.map(([company, Mark, quote]) => (
          <figure className="t-card" key={company}>
            <span className="t-badge">{createElement(Mark, { size: 26 })}</span>
            <blockquote>“{quote}”</blockquote>
            <figcaption>{company}</figcaption>
          </figure>
        ))}
      </div>
      <div className="t-controls">
        <div aria-hidden="true"><span style={{ left: progress * 80 + '%' }} /></div>
        <button type="button" aria-controls="team-quotes" aria-label="Previous testimonial" disabled={!progress} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
        <button type="button" aria-controls="team-quotes" aria-label="Next testimonial" disabled={progress === 1} onClick={() => move(1)}><ArrowRight size={20} /></button>
      </div>
    </section>
  )
}
