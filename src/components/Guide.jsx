import { useEffect, useRef } from 'react'
import './Guide.css'

const clamp = x => Math.max(0, Math.min(1, x))
const smooth = x => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

// Cross the page in the whitespace above each section. All waypoints are
// measured in document coordinates so scrolling back retraces the same arcs.
function route() {
  const slot = document.querySelector('.guide-slot').getBoundingClientRect()
  const w = document.documentElement.clientWidth, h = window.innerHeight
  const start = slot.top + window.scrollY + slot.width / 2
  const altitude = h * .42
  const stops = [0, ...Array.from(document.querySelectorAll('.App > section:not(#home)'),
    section => section.getBoundingClientRect().top + window.scrollY + 58 - altitude
  ).filter(y => y > 0)]
  const end = document.documentElement.scrollHeight - h
  const scale = Math.min(140, Math.max(70, w * .11), h * .26)
  const reach = Math.min(w * .43, w / 2 - scale / 2 - 6)

  return scroll => {
    const next = stops.findIndex(y => y > scroll)
    const i = next < 0 ? stops.length - 1 : next - 1
    const from = stops[i], to = stops[i + 1] ?? Math.max(end, from + 1)
    const t = clamp((scroll - from) / (to - from))
    const side = i % 2 ? -1 : 1
    const launch = smooth(clamp(scroll / Math.min(h * .42, 320)))
    // The final half-arc parks the guide near the edge beside the footer.
    const angle = Math.PI * t * (next < 0 ? .5 : 1)
    const sweep = Math.sin(angle)
    const x = w / 2 + side * reach * sweep
    const y = mix(start, altitude - h * .16 * Math.sin(2 * angle) + h * .07 * sweep, launch)
    const size = mix(slot.width, scale * (.78 + .22 * sweep), launch)
    const stop = next >= 0 && t > .5 ? next : i
    const greeting = 1 - smooth(clamp(Math.abs(scroll - stops[stop]) / Math.min(220, (to - from) * .45)))
    return { x, y, size, greeting, stop }
  }
}

export default function Guide() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const canvas = el.querySelector('canvas')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let model, frame, path, lastTime, dead = false
    let progress = window.scrollY, bank = 0

    function schedule() {
      if (!motion.matches && !frame) frame = requestAnimationFrame(tick)
    }
    function measure() {
      path = route()
      schedule()
    }
    function tick(now) {
      frame = null
      const dt = Math.max(.001, Math.min(.05, (now - (lastTime ?? now - 16)) / 1000))
      const target = Math.max(0, window.scrollY)
      const previousX = path(progress).x
      progress = mix(progress, target, 1 - Math.exp(-dt * 18))
      if (Math.abs(target - progress) < .35) progress = target
      const { x, y, size, greeting, stop } = path(progress)
      const velocity = (x - previousX) / (dt * window.innerWidth)
      bank = mix(bank, Math.tanh(velocity), 1 - Math.exp(-dt * 16))
      if (progress === target && Math.abs(bank) < .01) bank = 0
      el.style.transform = `translate3d(${x-110}px,${y-110}px,0) scale(${size/220})`
      if (model) {
        model.pose(progress / 420, bank, greeting, stop)
        el.classList.add('rendered')
      }
      lastTime = now
      if (progress !== target || bank) schedule()
      else lastTime = null
    }
    function reset() {
      cancelAnimationFrame(frame)
      frame = lastTime = null
      progress = window.scrollY
      bank = 0
      if (motion.matches) return
      measure()
      if (!model) import('./guideModel').then(({ createGuide }) => {
        if (dead || model || motion.matches) return
        model = createGuide(canvas)
        schedule()
      }).catch(() => { /* Keep the pre-rendered guide on devices without WebGL. */ })
    }
    const observer = new ResizeObserver(measure)
    document.querySelectorAll('.App > section,.guide-slot,.footer').forEach(section => observer.observe(section))
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    reset()
    motion.addEventListener('change', reset)
    return () => {
      dead = true
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', schedule)
      motion.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
      model?.dispose()
    }
  }, [])
  return <div ref={ref} className="flow-guide" aria-hidden="true"><canvas /></div>
}
