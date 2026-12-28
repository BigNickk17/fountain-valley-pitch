import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** A small three.js scene: berries, mochi cubes, sprinkles and a gummy ring float and follow the mouse. */
export default function ToppingScene({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.set(0, 0, 14)
    scene.add(new THREE.HemisphereLight(0xfffaf2, 0x23472f, 2.2))
    const sun = new THREE.DirectionalLight(0xffffff, 2.4)
    sun.position.set(4, 6, 8)
    scene.add(sun)

    const mat = (color: number, rough = 0.45) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 })
    const kinds = [
      { geo: new THREE.SphereGeometry(0.55, 32, 24), mat: mat(0x3b4a9c, 0.35), n: 6 }, // blueberries
      { geo: new THREE.SphereGeometry(0.75, 32, 24), mat: mat(0xe63950, 0.4), n: 4 }, // strawberries (round)
      { geo: new THREE.BoxGeometry(0.9, 0.9, 0.9, 4, 4, 4), mat: mat(0xfffaf2, 0.8), n: 5 }, // mochi
      { geo: new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), mat: mat(0xffb627), n: 10 }, // sprinkles
      { geo: new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), mat: mat(0xe0457b), n: 10 },
      { geo: new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), mat: mat(0xb9a3e3), n: 8 },
      { geo: new THREE.TorusGeometry(0.55, 0.24, 16, 32), mat: mat(0x2f9e5b, 0.3), n: 3 }, // gummy rings
    ]
    // soften the mochi corners a little
    const pos = kinds[2].geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i)
      v.normalize().multiplyScalar(0.62).lerp(new THREE.Vector3().fromBufferAttribute(pos, i), 0.55)
      pos.setXYZ(i, v.x, v.y, v.z)
    }
    kinds[2].geo.computeVertexNormals()

    const group = new THREE.Group()
    scene.add(group)
    const items: { mesh: THREE.Mesh; spin: THREE.Vector3; base: THREE.Vector3; phase: number }[] = []
    kinds.forEach(({ geo, mat, n }) => {
      for (let i = 0; i < n; i++) {
        const mesh = new THREE.Mesh(geo, mat)
        const base = new THREE.Vector3((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 6)
        mesh.position.copy(base)
        mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
        group.add(mesh)
        items.push({ mesh, base, phase: Math.random() * Math.PI * 2, spin: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.8) })
      }
    })

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / Math.max(h, 1)
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const mouse = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1
      mouse.y = ((e.clientY - r.top) / r.height) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)

    // only render while the header is on screen
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) renderer.setAnimationLoop(tick)
      else renderer.setAnimationLoop(null)
    })
    io.observe(el)

    const clock = new THREE.Clock()
    function tick() {
      const t = clock.getElapsedTime()
      const dt = Math.min(clock.getDelta(), 0.05)
      items.forEach(({ mesh, spin, base, phase }) => {
        mesh.rotation.x += spin.x * 0.02
        mesh.rotation.y += spin.y * 0.02
        mesh.position.y = base.y + Math.sin(t * 0.8 + phase) * 0.35
      })
      group.rotation.y += (mouse.x * 0.35 - group.rotation.y) * 0.05
      group.rotation.x += (mouse.y * 0.2 - group.rotation.x) * 0.05
      group.position.x += (mouse.x * 0.6 - group.position.x) * (0.04 + dt)
      renderer.render(scene, camera)
    }
    renderer.setAnimationLoop(tick)

    return () => {
      renderer.setAnimationLoop(null)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      kinds.forEach(({ geo, mat }) => { geo.dispose(); mat.dispose() })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className={className} aria-hidden />
}
