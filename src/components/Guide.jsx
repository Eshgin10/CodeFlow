import { useEffect, useRef } from 'react'
import './Guide.css'

const clamp = x => Math.max(0, Math.min(1, x))
const smooth = x => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

// Scrolling advances the orbit while elapsed time keeps it moving at rest.
function route() {
  const slot = document.querySelector('.guide-slot').getBoundingClientRect()
  const w = document.documentElement.clientWidth, h = window.innerHeight
  const start = slot.top + window.scrollY + slot.width / 2
  const stops = [...document.querySelectorAll('.App > section:not(#home)')]
    .map(el => el.getBoundingClientRect().top + window.scrollY + 58)
  const scale = Math.min(154, Math.max(78, w * .13), h * .29)
  return (scroll, time) => {
    const launch = smooth(clamp(scroll / Math.min(h * .42, 320)))
    const phase = time * .52 + scroll / Math.max(300, h * .66)
    const sweep = .82 * Math.sin(phase) + .18 * Math.sin(phase * 2.3)
    const lift = .68 * Math.sin(phase * 2 - .9) + .32 * Math.sin(time * .65)
    const x = w / 2 + mix(Math.min(78, w * .12), w * .39, launch) * sweep
    const depth = .86 + .14 * Math.cos(phase * 1.4)
    const size = mix(slot.width, scale * depth, launch)
    const index = stops.findIndex(top => top > scroll + h * .2)
    const stop = index < 0 ? stops.length : index + 1
    const heading = stops[stop - 1] - scroll
    const visit = smooth(clamp(1 - Math.abs(heading / h - .47) / .25))
    // Glide through the space above each heading without stopping the lateral sweep.
    const altitude = mix(h * (.49 + .32 * lift), heading, visit)
    const y = mix(start + Math.sin(time * 1.45) * 7 - Math.min(scroll * .65, 92), altitude, launch)
    return [x, Math.max(size * .5, y), size, mix(1, visit, launch), launch < .5 ? 0 : stop]
  }
}

function overContent(x, y, size) {
  const radius = size * .29
  for (const [dx,dy] of [[0,0],[-1,-1],[1,-1],[-1,1],[1,1]]) {
    const el = document.elementFromPoint(x + dx * radius, y + dy * radius)
    if (el?.closest('a,button,input,.hero-proof-badge')) return true
    if (dx === 0 && el) {
      const range = document.createRange()
      for (const child of el.childNodes) {
        if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) continue
        range.selectNodeContents(child)
        for (const rect of range.getClientRects()) {
          if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return true
        }
      }
    }
  }
  return false
}

export default function Guide() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const canvas = el.querySelector('canvas')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let model, frame, path, previousX, lastTime, lastPaint = -Infinity, speed = 0, dead = false
    const measure = () => { path = route() }
    const observer = new ResizeObserver(measure)
    document.querySelectorAll('.App > section,.guide-slot').forEach(section => observer.observe(section))
    window.addEventListener('resize', measure)

    let progress = window.scrollY, time = 0, lastCheck = -Infinity
    function tick(now) {
      const dt = Math.max(.001, Math.min(.08, (now - (lastTime ?? now)) / 1000))
      time += dt
      progress = mix(progress, window.scrollY, 1 - Math.exp(-dt * 7))
      const [x,y,size,greeting,stop] = path(progress, time)
      const target = Math.max(-1, Math.min(1, (x - (previousX ?? x)) / (dt * window.innerWidth * .28)))
      speed = mix(speed, target, 1 - Math.exp(-dt * 8))
      if (now - lastCheck > 70) {
        el.classList.toggle('passing', overContent(x, y, size))
        lastCheck = now
      }
      previousX = x
      lastTime = now
      el.style.transform = `translate3d(${x-110}px,${y-110}px,0) scale(${size/220})`
      if (model && now - lastPaint >= 32 && y > -size) {
        model.pose(time, speed, greeting, stop)
        el.classList.add('rendered')
        lastPaint = now
      }
      frame = requestAnimationFrame(tick)
    }
    function reset() {
      cancelAnimationFrame(frame)
      if (motion.matches) return
      measure()
      frame = requestAnimationFrame(tick)
      if (!model) import('./guideModel').then(({ createGuide }) => {
        if (dead || model || motion.matches) return
        model = createGuide(canvas)
      }).catch(() => { /* Keep the pre-rendered guide on devices without WebGL. */ })
    }
    reset()
    motion.addEventListener('change', reset)
    return () => {
      dead = true
      observer.disconnect()
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
      model?.dispose()
    }
  }, [])
  return <div ref={ref} className="flow-guide" aria-hidden="true"><canvas /></div>
}
