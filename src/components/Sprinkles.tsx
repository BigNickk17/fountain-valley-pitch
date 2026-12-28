import { Particles, ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { ISourceOptions } from '@tsparticles/engine'
import { SPRINKLES } from '@/lib/pop'

const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: 'transparent' },
  fpsLimit: 60,
  pauseOnOutsideViewport: true,
  pauseOnBlur: true,
  detectRetina: true,
  particles: {
    number: { value: 40, density: { enable: true } },
    paint: { fill: { enable: true, color: { value: SPRINKLES }, opacity: { min: 0.75, max: 1 } } },
    shape: { type: 'square' },
    opacity: { value: { min: 0.7, max: 1 } },
    size: { value: { min: 3, max: 6 } },
    rotate: { value: { min: 0, max: 360 }, animation: { enable: true, speed: 6 } },
    move: { enable: true, speed: { min: 0.3, max: 0.9 }, direction: 'bottom', outModes: { default: 'out' }, drift: { min: -0.4, max: 0.4 } },
    
    wobble: { enable: true, distance: 6, speed: 4 },
  },
  interactivity: {
    detectsOn: 'window',
    events: { onHover: { enable: true, mode: 'repulse' } },
    modes: { repulse: { distance: 110, duration: 0.5, speed: 0.6 } },
  },
}

/** Sprinkles drifting down behind the hero; they scatter away from the cursor. */
export default function Sprinkles({ className }: { className?: string }) {
  return (
    <ParticlesProvider init={loadSlim}>
      <Particles id="hero-sprinkles" options={options} className={className} />
    </ParticlesProvider>
  )
}
