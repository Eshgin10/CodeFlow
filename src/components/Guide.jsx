import { useEffect, useRef } from 'react'
import './Guide.css'

const clamp = x => Math.max(0, Math.min(1, x))
const smooth = x => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

// Fly across each section's clear top margin. Between sections stay in the gutter.
function route() {
  const slot = document.querySelector('.guide-slot').getBoundingClientRect()
  const w = document.documentElement.clientWidth, h = window.innerHeight
  const size = slot.width
  const start = slot.top + window.scrollY + size / 2
  const edgeSize = Math.max(w < 768 ? 36 : 48, Math.min(115, (w - 1200) * .85))
  const edge = Math.max(edgeSize * .41, (w - 1270) / 4)
  const middle = w / 2
  const inset = Math.min(100, h * .16)
  const sections = [...document.querySelectorAll('.App > section:not(#home)')]
  const stops = sections.map(el => el.getBoundingClientRect().top + window.scrollY + el.clientTop + 57)
  const launch = Math.min(start - 20, h * .26)
  // Limit each passage to half the distance to the next one on tall displays.
  const span = Math.min(h * .66, stops[0] - inset - launch - 40,
    ...stops.slice(1).map((y,i) => (y - stops[i]) * .72))
  return scroll => {
    const y = Math.max(0, scroll)
    if (y < launch) {
      const t = smooth(y / launch)
      return [mix(middle,w-edge,t), start-y, mix(size,edgeSize,t), t, 1-t]
    }
    let side = 1, last = launch, lastY = start - launch
    for (const [i, stop] of stops.entries()) {
      const end = stop - inset, begin = end - span
      if (y < begin) {
        const t = smooth(clamp((y-last)/(begin-last)))
        return [side > 0 ? w-edge : edge, mix(lastY, inset+span,t), edgeSize, side, 0]
      }
      const final = i === stops.length - 1
      if (y < end || final) {
        const t = smooth(clamp((y-begin)/span))
        const facing = side * (1 - (final ? 1 : 2) * t)
        const lift = final ? t : Math.sin(Math.PI * t)
        return [middle + facing * (middle-edge), stop-y, mix(edgeSize,125,lift), facing, lift, i+1]
      }
      side *= -1
      last = end
      lastY = inset
    }
  }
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

    function tick(now) {
      const [x,y,size,side,greeting,stop] = path(window.scrollY)
      const dt = Math.max(.001, (now - (lastTime ?? now)) / 1000)
      const target = Math.max(-1, Math.min(1, (x - (previousX ?? x)) / (dt * 850)))
      speed = mix(speed, target, 1 - Math.exp(-dt * 10))
      previousX = x
      lastTime = now
      el.style.transform = `translate3d(${x-110}px,${y-110}px,0) scale(${size/220})`
      if (model && now - lastPaint >= 32 && y > -size) {
        model.pose(now / 1000, side, speed, greeting, stop)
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
