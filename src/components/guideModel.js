import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Model space: +Z faces the viewer, Y is up. Render only the small guide canvas.
export function createGuide(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setSize(Math.min(480, Math.round(220 * devicePixelRatio)), Math.min(480, Math.round(220 * devicePixelRatio)), false)
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-2, 2, 2, -2, .1, 25)
  camera.position.z = 8
  const group = (parent, x = 0, y = 0, z = 0) => {
    const g = new T.Group()
    parent.add(g)
    g.position.set(x, y, z)
    return g
  }
  const bot = group(scene)
  const head = group(bot, 0, .35)
  const material = (color, roughness = .33) => new T.MeshStandardMaterial({ color, roughness })
  const led = color => new T.MeshBasicMaterial({ color })
  const pearl = material(0xf5f9ff), blue = material(0x2050e4), navy = material(0x122151)
  const glass = material(0x07132d, .23), cyan = led(0x67faff), white = led(0xffffff)
  const sphere = new T.SphereGeometry(1, 32, 24)
  function mesh(parent, geometry, mat, x, y, z) {
    const part = new T.Mesh(geometry, mat)
    parent.add(part)
    part.position.set(x, y, z)
    return part
  }
  function oval(parent, mat, x, y, z, a, b, c) {
    const part = mesh(parent, sphere, mat, x, y, z)
    part.scale.set(a, b, c)
    return part
  }
  function shell(parent, mat, x, y, z, w, h, depth, radius) {
    return mesh(parent, new RoundedBoxGeometry(w, h, depth, 6, radius), mat, x, y, z)
  }
  function line(parent, mat, radius, points) {
    const path = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)))
    return mesh(parent, new T.TubeGeometry(path, 18, radius, 10), mat, 0, 0, 0)
  }

  shell(head, pearl, 0, 0, 0, 2.44, 1.77, 1.62, .68)
  shell(head, navy, 0, -.035, .536, 2.15, 1.43, .72, .36)
  shell(head, glass, 0, -.035, .575, 2.08, 1.36, .72, .36)
  const stalk = group(head, 0, .84, -.1)
  shell(stalk, navy, 0, .17, 0, .085, .4, .085, .04)
  oval(stalk, blue, 0, .38, 0, .155, .155, .155)
  oval(stalk, cyan, 0, .4, .115, .085, .085, .048)

  const face = group(head, 0, 0, .94)
  const eyes = [], arms = [], happyEyes = []
  for (const side of [-1, 1]) {
    oval(head, navy, side * 1.17, 0, 0, .19, .45, .43)
    oval(head, blue, side * 1.255, 0, 0, .205, .415, .395)
    oval(head, cyan, side * 1.435, 0, 0, .04, .175, .155)
    const eye = group(face, side * .43, .04)
    shell(eye, cyan, 0, 0, 0, .19, .39, .19, .095)
    oval(eye, white, -.018, .095, .09, .04, .048, .014)
    eyes.push(eye)
    const x = side * .43
    happyEyes.push(line(face, cyan, .04, [[x-.123,0,0],[x,.115,0],[x+.123,0,0]]))
    oval(face, led(0xff99ac), side * .64, -.19, 0, .104, .04, .02)
    const arm = group(bot, side * .605, -.72)
    oval(arm, navy, 0, 0, 0, .16, .16, .16)
    oval(arm, blue, 0, -.16, 0, .19, .245, .19)
    oval(arm, pearl, 0, -.39, 0, .226, .34, .24)
    arms.push(arm)
  }
  line(face, cyan, .034, [[-.155,-.15,0],[0,-.238,0],[.155,-.15,0]])
  oval(bot, navy, 0, -.526, 0, .44, .26, .41)
  shell(bot, pearl, 0, -.959, 0, 1.28, 1.025, 1.08, .5)
  shell(bot, blue, 0, -.954, .484, .66, .414, .2, .1)
  for (const d of [-1, 1]) {
    line(bot, white, .026, [[.09*d,-.875,.59],[.18*d,-.95,.59],[.09*d,-1.025,.59]])
  }
  oval(bot, blue, 0, -1.425, 0, .39, .115, .34)
  oval(bot, cyan, 0, -1.51, 0, .26, .055, .23)

  scene.add(new T.HemisphereLight(0xffffff, 0x879bd6, 1.63))
  for (const [x,y,z,power,color] of [[-4,6,4,2.1,0xffffff],[4,2,-3,3.8,0x9ecfff],[2,-3,2,.48,0xb0deff]]) {
    const light = new T.DirectionalLight(color, power)
    light.position.set(x,y,z)
    scene.add(light)
  }
  return {
    pose(t, side, speed, greeting, stop = 0) {
      const sway = Math.sin(t * 2.55)
      bot.position.y = sway * .057
      bot.rotation.set(-.04 + .04 * sway, -.47 * side, -.12 * side - speed * .14)
      head.rotation.set(.04 * Math.sin(t * 2), .095 * Math.sin(t * 1.3), .09 * Math.cos(t * 1.6))
      stalk.rotation.z = .24 + .13 * sway
      const blink = Math.min(1, .075 + Math.abs((t + 1.3) % 4.1 - 2.05) * 9)
      const happy = (stop === 3 || stop === 5) && greeting > .72
      eyes.forEach((eye, i) => {
        eye.visible = !happy
        happyEyes[i].visible = happy
        eye.scale.y = stop === 2 && i === 1 ? Math.min(blink, 1 - .92 * greeting ** 5) : blink
      })
      const wave = greeting * (1.33 + .23 * Math.sin(t * 6))
      arms[0].rotation.z = -.43 - .1 * sway - Math.abs(speed) * .5 - (stop % 2 || happy ? wave : 0)
      arms[1].rotation.z = .44 + .1 * sway + (stop % 2 && !happy ? 0 : wave) + Math.abs(speed) * .35
      renderer.render(scene, camera)
    },
    dispose() {
      const resources = new Set()
      scene.traverse(o => { if (o.isMesh) { resources.add(o.geometry); resources.add(o.material) } })
      resources.forEach(r => r.dispose())
      renderer.dispose()
    }
  }
}
