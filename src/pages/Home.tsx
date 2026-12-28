import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { animate, stagger } from 'animejs'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import RevealHeading from '@/components/RevealHeading'
import Tilt from '@/components/Tilt'
import { useOnceInView, useReducedMotion } from '@/hooks/motion'
import { sprinklePop } from '@/lib/pop'
import { MapPin, Phone } from 'lucide-react'
import { business, directionsUrl } from '@/data/business'
import CupStory from '@/sections/CupStory'
import About from '@/sections/About'
import Reviews from '@/sections/Reviews'

const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
const todayHours = business.hours.find((h) => h.day === todayName)?.time ?? ''

function FeaturedFlavors() {
  const flavors = business.featured
    .map((name) => business.menu[0].items.find((i) => i.name === name))
    .filter((i) => i !== undefined)
  const reduced = useReducedMotion()
  const grid = useRef<HTMLUListElement>(null)

  // anime.js: the labels flip down like machine tags, rippling out from the middle of the grid
  useOnceInView(grid, () => {
    const el = grid.current
    if (!el || reduced) return
    const cols = getComputedStyle(el).gridTemplateColumns.split(' ').length
    const cards = el.querySelectorAll('.fav-card')
    const anim = animate(cards, {
      rotateX: [-95, 0],
      opacity: [0, 1],
      y: [30, 0],
      delay: stagger(90, { grid: [cols, Math.ceil(cards.length / cols)], from: 'center' }),
      duration: 1100,
      ease: 'outElastic(1, .55)',
    })
    return () => { anim.revert() }
  })

  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <RevealHeading text="Guest favorites" effect="flip" split="chars" className="text-ink" />
          <Link to="/menu" className="font-bold text-leaf underline decoration-2 underline-offset-4">
            See the full menu
          </Link>
        </div>
        <ul ref={grid} className="tile-wall mt-10 grid gap-3 rounded-[2rem] p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          {flavors.map((item) => (
            <Tilt as="li" key={item.name} max={12} className="fav-card rounded-xl bg-coral-deep px-5 py-4 text-white shadow-md" style={reduced ? undefined : { opacity: 0, transformOrigin: '50% 0%' }}>
              <p className="font-heading text-xl font-semibold" style={{ transform: 'translateZ(30px)' }}>{item.name}</p>
              <p className="mt-0.5 text-white/85" style={{ transform: 'translateZ(18px)' }}>{item.desc}</p>
            </Tilt>
          ))}
        </ul>
      </div>
    </section>
  )
}

const DRIPS = Array.from({ length: 22 }, (_, i) => ({
  left: (i / 22) * 100 + ((i * 37) % 7) * 0.3,
  w: 18 + ((i * 53) % 28),
  h: 22 + ((i * 71) % 60),
}))

function VisitStrip() {
  const root = useRef<HTMLElement>(null)
  // green froyo drips hang off the reviews section and slowly ooze (only while on screen)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tweens = gsap.utils.toArray<HTMLElement>('.drip').map((d) =>
          gsap.fromTo(d, { scaleY: gsap.utils.random(0.55, 0.8) }, { scaleY: gsap.utils.random(1.05, 1.35), duration: gsap.utils.random(1.6, 3), ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true }),
        )
        gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.play() : t.pause())) } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )
  return (
    <section ref={root} className="relative bg-tangerine px-6 pt-24 pb-14 text-ink">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-3 bg-tile-deep" />
        {DRIPS.map((d, i) => (
          <span key={i} className="drip absolute top-0 origin-top rounded-b-full bg-tile-deep" style={{ left: `${d.left}%`, width: d.w, height: d.h }} />
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Open today, {todayHours}</h2>
          <p className="mt-2 text-lg">
            {business.address.line1}, Fountain Valley.{' '}
            <Link to="/about" className="font-bold underline decoration-2 underline-offset-4">Hours, parking and FAQ</Link>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={business.phoneHref} onClick={sprinklePop} className="squish inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-lg font-bold text-white">
            <Phone className="size-5" /> Call {business.phone}
          </a>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="squish inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-6 text-lg font-bold">
            <MapPin className="size-5" /> Get directions
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <CupStory />
      <About />
      <FeaturedFlavors />
      <Reviews />
      <VisitStrip />
    </>
  )
}
