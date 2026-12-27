import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { MapPin, Phone } from 'lucide-react'
import SplitText from '@/components/SplitText'
import { business, directionsUrl } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'

const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
const todayHours = business.hours.find((h) => h.day === todayName)?.time ?? ''

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ delay: 0.2 })
          .from('.hero-fade', { autoAlpha: 0, y: 24, stagger: 0.12, duration: 0.7, ease: 'power3.out' }, 0.6)
          .from('.hero-blob', { scale: 0, autoAlpha: 0, stagger: 0.15, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0)
        const float = gsap.to('.hero-blob', {
          y: (i) => (i % 2 ? 26 : -26),
          rotate: (i) => (i % 2 ? 12 : -12),
          duration: 4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
        // the blurred blobs are costly to repaint: only float them while the hero is on screen
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? float.resume() : float.pause()),
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[min(92svh,860px)] items-center overflow-hidden bg-cream px-6 pt-28 pb-20"
    >
      {/* playful background blobs */}
      <div aria-hidden className="hero-blob absolute will-change-transform -top-16 -left-20 size-72 rounded-full bg-tangerine/40 blur-2xl" />
      <div aria-hidden className="hero-blob absolute will-change-transform top-1/3 -right-24 size-96 rounded-full bg-coral/30 blur-2xl" />
      <div aria-hidden className="hero-blob absolute will-change-transform -bottom-20 left-1/4 size-64 rounded-full bg-leaf/25 blur-2xl" />

      <div className="relative mx-auto w-full max-w-5xl text-center">
        <p className="hero-fade mb-5 inline-block rounded-full bg-white/80 px-4 py-1.5 text-sm font-bold tracking-wide text-leaf uppercase shadow-sm">
          {business.cuisine} · Fountain Valley
        </p>

        {reduced ? (
          <h1 className="font-heading text-5xl leading-[1.05] font-semibold text-ink sm:text-7xl md:text-8xl">
            {business.name}
          </h1>
        ) : (
          <SplitText
            text={business.name}
            tag="h1"
            trigger="load"
            effect="pop"
            splitType="chars"
            delay={45}
            duration={0.7}
            hoverEffect="wave"
            className="font-heading text-5xl leading-[1.05] font-semibold text-ink sm:text-7xl md:text-8xl"
          />
        )}

        <p className="hero-fade mx-auto mt-6 max-w-xl text-lg text-ink/75 sm:text-xl">{business.tagline}</p>

        <div className="hero-fade mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-coral-deep px-7 py-3.5 text-lg font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-4 focus-visible:ring-coral/40 focus-visible:outline-none"
          >
            <Phone className="size-5" /> Call {business.phone}
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-lg font-bold text-ink transition hover:-translate-y-0.5 hover:border-leaf hover:text-leaf focus-visible:ring-4 focus-visible:ring-leaf/40 focus-visible:outline-none"
          >
            <MapPin className="size-5" /> Get directions
          </a>
        </div>

        <p className="hero-fade mt-6 text-sm font-semibold text-ink/60">Today: {todayHours}</p>
      </div>
    </section>
  )
}
