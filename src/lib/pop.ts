import confetti from 'canvas-confetti'

const SPRINKLES = ['#b8235f', '#ffb627', '#b9a3e3', '#ffffff', '#e0457b', '#2f9e5b']

/** A small sprinkle pop from wherever the button was tapped. It never blocks the link. */
export function sprinklePop(e: { clientX: number; clientY: number }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const x = e.clientX / window.innerWidth
  const y = e.clientY / window.innerHeight
  confetti({ particleCount: 36, spread: 70, startVelocity: 24, scalar: 0.7, ticks: 90, shapes: ['square'], colors: SPRINKLES, origin: { x: x || 0.5, y: y || 0.5 }, zIndex: 70 })
}

export { SPRINKLES }
