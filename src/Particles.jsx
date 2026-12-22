import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Thousands of dust grains that assemble into a shoe as `progress` goes 0 -> 1
function samples(n) {
  const c = document.createElement('canvas'); c.width = 400; c.height = 220
  const g = c.getContext('2d')
  const fill = (color, d) => { g.fillStyle = color; g.fill(new Path2D(d)) }
  fill('#9a642d', 'M40 160 C25 110 35 60 60 45 C90 80 130 75 160 40 L195 50 C235 105 290 110 340 125 C375 135 380 150 372 160 Z')
  fill('#0f3a2a', 'M38 160 H376 C385 182 365 190 340 190 H130 L125 178 H105 L100 195 H42 Z')
  g.strokeStyle = '#d19b32'; g.lineWidth = 9
  g.stroke(new Path2D('M170 62 L205 40 M188 80 L225 60 M208 95 L245 76 M232 106 L266 89 M42 160 H375 M262 160 C270 135 310 122 340 126'))
  const data = g.getImageData(0, 0, 400, 220).data, filled = []
  for (let i = 0; i < 400 * 220; i++) if (data[i * 4 + 3] > 200) filled.push(i)
  return Array.from({ length: n }, () => {
    const i = filled[(Math.random() * filled.length) | 0]
    return { x: (i % 400 - 205) / 60, y: (115 - Math.floor(i / 400)) / 60, z: (Math.random() - 0.5) * 0.9, rgb: data.slice(i * 4, i * 4 + 3) }
  })
}

export default function Particles({ progress }) {
  const box = useRef()
  useEffect(() => {
    const el = box.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ alpha: true }) } catch { return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(renderer.domElement)
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    const N = 14000, pts = samples(N)
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3)
    const scatter = pts.map(() => [(Math.random() - 0.5) * 11, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6])
    const clean = pts.map(p => new THREE.Color().setRGB(p.rgb[0] / 255, p.rgb[1] / 255, p.rgb[2] / 255, THREE.SRGBColorSpace))
    const dirt = new THREE.Color(0x8b7355), tmp = new THREE.Color()
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const mat = new THREE.PointsMaterial({ size: 0.035, vertexColors: true })
    const cloud = new THREE.Points(geo, mat); scene.add(cloud)

    const mouse = new THREE.Vector2(99, 99)
    const move = e => {
      const r = el.getBoundingClientRect(), h = Math.tan(THREE.MathUtils.degToRad(20)) * camera.position.z
      mouse.set(((e.clientX - r.left) / r.width * 2 - 1) * h * camera.aspect, (1 - (e.clientY - r.top) / r.height * 2) * h)
    }
    const leave = () => mouse.set(99, 99)
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight
      renderer.setSize(w, h); camera.aspect = w / h
      camera.position.z = Math.max(7, 9.5 / camera.aspect); camera.updateProjectionMatrix()
    }); ro.observe(el)

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let k = 0
    renderer.setAnimationLoop(t => {
      k += ((still ? 1 : progress.current) - k) * 0.08
      const e = k * k * (3 - 2 * k)
      pts.forEach((p, i) => {
        const s = scatter[i], wave = still ? 0 : Math.sin(t * 0.001 + i) * 0.25 * (1 - e)
        let x = s[0] + (p.x - s[0]) * e + wave, y = s[1] + (p.y - s[1]) * e + wave
        const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 0.8 && d > 0) { x += dx / d * (0.8 - d); y += dy / d * (0.8 - d) }
        pos.set([x, y, s[2] + (p.z - s[2]) * e], i * 3)
        tmp.lerpColors(dirt, clean[i], e).toArray(col, i * 3)
      })
      geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true
      cloud.rotation.y = still ? 0 : Math.sin(t * 0.0005) * 0.12
      renderer.render(scene, camera)
    })
    return () => {
      renderer.setAnimationLoop(null); ro.disconnect()
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave)
      geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [progress])
  return <div ref={box} className="cloud" aria-label="Particles forming a shoe" role="img" />
}
