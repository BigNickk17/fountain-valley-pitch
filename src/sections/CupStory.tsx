import { lazy, Suspense, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import confetti from 'canvas-confetti'
import { MapPin, Phone } from 'lucide-react'
import SplitText from '@/components/SplitText'
import { business, directionsUrl } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'
import { sprinklePop } from '@/lib/pop'

const Sprinkles = lazy(() => import('@/components/Sprinkles'))

gsap.registerPlugin(ScrollTrigger)

const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
const todayHours = business.hours.find((h) => h.day === todayName)?.time ?? ''

const COLORS = {
  tart: '#fffaf2',
  taro: '#b9a3e3',
  mango: '#ffb627',
  berry: '#b8235f',
  berrySoft: '#f7d6e3',
}

/** The froyo cup, drawn in SVG. Each layer is its own group so the scroll story can move it. */
function Cup({ labels = true }: { labels?: boolean }) {
  return (
    <svg viewBox="0 -60 720 720" className="h-full w-full overflow-visible" role="img" aria-label="A froyo cup with plain tart, taro and mango swirls, topped with fruit, coconut jelly and sprinkles">
      <defs>
        <clipPath id="cupClip">
          <path d="M150 360 L370 360 L340 590 L180 590 Z" />
        </clipPath>
      </defs>
      <g transform="translate(100 0)">
      {/* soft-serve machine nozzle and the pour streams (animated version only) */}
      {labels && (<>
      <g className="nozzle">
        <rect x="200" y="-60" width="120" height="58" rx="14" fill="#e9eef0" stroke="#c9d3d6" strokeWidth="3" />
        <rect x="214" y="-46" width="92" height="10" rx="5" fill="#c9d3d6" />
        <path d="M236 -2 h48 l-8 34 h-32 Z" fill="#d7dfe2" stroke="#b9c4c8" strokeWidth="3" />
        <path d="M244 32 l4 10 l4 -8 l4 10 l4 -8 l4 10 l4 -8 l4 6" stroke="#b9c4c8" strokeWidth="3" fill="none" strokeLinejoin="round" />
        <rect x="330" y="-48" width="64" height="14" rx="7" fill="#b8235f" transform="rotate(-18 330 -41)" className="nozzle-handle" />
      </g>
      <g strokeLinecap="round" fill="none">
        <line className="stream stream-a" x1="260" y1="40" x2="260" y2="300" stroke={COLORS.tart} strokeWidth="22" />
        <line className="stream stream-b" x1="260" y1="40" x2="260" y2="248" stroke={COLORS.taro} strokeWidth="22" />
        <line className="stream stream-c" x1="260" y1="40" x2="260" y2="122" stroke={COLORS.mango} strokeWidth="22" />
      </g>
      </>)}
      <g className="cup-all">
        {/* cup */}
        <g className="layer-cup">
          <ellipse cx="260" cy="596" rx="96" ry="10" fill="#000" opacity="0.18" />
          <g clipPath="url(#cupClip)">
            <rect x="140" y="350" width="240" height="250" fill={COLORS.tart} />
            {Array.from({ length: 9 }, (_, i) => (
              <rect key={i} x={146 + i * 28} y="350" width="13" height="250" fill={COLORS.berrySoft} />
            ))}
            <rect x="140" y="430" width="240" height="46" fill={COLORS.berry} />
          </g>
          <rect x="138" y="346" width="244" height="22" rx="11" fill={COLORS.tart} stroke="#e9e1d6" strokeWidth="2" />
        </g>

        {/* plain tart swirl */}
        <g className="layer-a">
          <rect x="146" y="298" width="228" height="62" rx="31" fill={COLORS.tart} stroke="#e9e1d6" strokeWidth="2" />
          <path d="M176 314 Q 260 298 344 314" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.9" />
        </g>

        {/* taro swirl */}
        <g className="layer-b">
          <rect x="170" y="246" width="180" height="58" rx="29" fill={COLORS.taro} />
          <path d="M196 262 Q 260 248 324 262" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.45" />
        </g>

        {/* mango swirl + tip */}
        <g className="layer-c">
          <rect x="194" y="198" width="132" height="54" rx="27" fill={COLORS.mango} />
          <path d="M260 118 C 276 150, 312 170, 302 202 L 218 202 C 208 170, 244 150, 260 118 Z" fill={COLORS.mango} />
          <path d="M260 118 q 22 -8 14 -30" stroke={COLORS.mango} strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d="M216 214 Q 260 202 304 214" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.5" />
        </g>

        {/* toppings */}
        <g className="layer-t">
          <g className="topping">
            <path d="M180 300 a 18 18 0 0 1 36 0 Z" fill="#e63950" />
            <circle cx="191" cy="294" r="1.6" fill="#ffe08a" /><circle cx="203" cy="290" r="1.6" fill="#ffe08a" /><circle cx="198" cy="298" r="1.6" fill="#ffe08a" />
          </g>
          <g className="topping">
            <path d="M310 250 a 16 16 0 0 1 32 0 Z" fill="#e63950" />
            <circle cx="320" cy="245" r="1.5" fill="#ffe08a" /><circle cx="330" cy="242" r="1.5" fill="#ffe08a" />
          </g>
          <circle className="topping" cx="232" cy="248" r="9" fill="#3b4a9c" />
          <circle className="topping" cx="290" cy="196" r="8" fill="#3b4a9c" />
          <circle className="topping" cx="352" cy="300" r="9" fill="#3b4a9c" />
          <rect className="topping" x="270" y="282" width="20" height="18" rx="5" fill="#e6f6ff" opacity="0.85" stroke="#bfe3f5" />
          <rect className="topping" x="206" y="226" width="18" height="17" rx="5" fill="#e6f6ff" opacity="0.85" stroke="#bfe3f5" />
          {[
            [236, 300, '#e63950', 20], [322, 290, '#2f9e5b', -30], [250, 266, '#3b4a9c', 60], [300, 236, '#e0457b', -15],
            [214, 276, '#ffb627', 40], [276, 214, '#2f9e5b', 75], [242, 190, '#e63950', -50], [336, 270, '#ffffff', 10],
          ].map(([x, y, c, r], i) => (
            <g key={i} className="topping"><rect x={x as number} y={y as number} width="12" height="4" rx="2" fill={c as string} transform={`rotate(${r} ${x} ${y})`} /></g>
          ))}
        </g>
      </g>
      </g>

      {/* labels for the exploded view */}
      {labels && (
      <g className="labels font-heading" fill="#fff" fontSize="26" fontWeight="600">
        {[
          { y: 45, text: 'Fruit & jelly' },
          { y: 135, text: 'Mango' },
          { y: 235, text: 'Taro' },
          { y: 329, text: 'Plain tart' },
          { y: 520, text: 'Your cup' },
        ].map((l) => (
          <g key={l.text} className="label">
            <line className="label-line" x1="410" y1={l.y} x2="450" y2={l.y} stroke="#fff" strokeWidth="2" />
            <text x="462" y={l.y + 9}>{l.text}</text>
          </g>
        ))}
      </g>
      )}
    </svg>
  )
}

function CallButtons({ dark = true }: { dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={business.phoneHref}
        onClick={sprinklePop}
        className="squish inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-coral-deep px-6 text-lg font-bold text-white shadow-lg transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none"
      >
        <Phone className="size-5" /> Call {business.phone}
      </a>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 px-6 text-lg font-bold transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:outline-none ${
          dark ? 'border-white/70 text-white hover:bg-white/10 focus-visible:ring-white/60' : 'border-ink/20 text-ink hover:border-leaf hover:text-leaf'
        }`}
      >
        <MapPin className="size-5" /> Get directions
      </a>
    </div>
  )
}

/** Reduced-motion version: the finished cup and the same words, no scroll story. */
function StaticStory() {
  return (
    <section id="top" className="tile-wall px-6 pt-28 pb-16 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="font-heading text-5xl font-semibold sm:text-7xl">Build your cup.</h1>
          <p className="mt-5 max-w-md text-xl text-white/90">
            Twenty homemade flavors and a topping bar with everything, at {business.name} in Fountain Valley.
          </p>
          <p className="mt-3 text-white/80">Open today {todayHours}</p>
          <div className="mt-8">
            <CallButtons />
          </div>
        </div>
        <div className="h-[420px]">
          <Cup labels={false} />
        </div>
      </div>
    </section>
  )
}

export default function CupStory() {
  const reduced = useReducedMotion()
  const [wide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches)
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduced) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (ctx) => {
        const desktop = ctx.conditions?.desktop
        let burst = false

        gsap.set(['.layer-a', '.layer-b', '.layer-c'], { scaleY: 0.1, scaleX: 0.6, autoAlpha: 0, transformOrigin: '50% 100%' })
        gsap.set('.topping', { y: -360, autoAlpha: 0, rotation: () => gsap.utils.random(-260, 260), transformOrigin: '50% 50%' })
        gsap.set('.stream', { strokeDasharray: 400, strokeDashoffset: 400 })
        gsap.set('.nozzle', { y: -140, autoAlpha: 0 })
        gsap.set('.label', { autoAlpha: 0 })
        gsap.set('.label-line', { scaleX: 0, transformOrigin: '0% 50%' })
        gsap.set('.cap', { autoAlpha: 0, y: 30 })
        gsap.set('.cap-intro', { autoAlpha: 1, y: 0 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            onUpdate: (self) => {
              // sprinkle burst once the cup is finished (scrolling down only)
              if (self.isActive && self.progress > 0.84 && self.progress < 0.99 && self.direction === 1 && !burst) {
                burst = true
                confetti({
                  particleCount: 140,
                  spread: 85,
                  startVelocity: 38,
                  scalar: 0.9,
                  shapes: ['square'],
                  colors: ['#b8235f', '#ffb627', '#b9a3e3', '#ffffff', '#e0457b', '#2f9e5b'],
                  origin: desktop ? { x: 0.66, y: 0.4 } : { x: 0.5, y: 0.62 },
                  disableForReducedMotion: true,
                })
              }
              if (self.progress < 0.7) burst = false
            },
          },
        })

        // Scene 1: intro holds, then hands over to the flavors
        tl.to({}, { duration: 1 })
          .to('.cap-intro', { autoAlpha: 0, y: -30, duration: 0.5 })
          .to('.cap-flavors', { autoAlpha: 1, y: 0, duration: 0.5 }, '<0.2')
          // the machine slides in, then pours each swirl: stream down, layer squishes in, stream lifts away
          .to('.nozzle', { y: 0, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)' }, '<')
          .to('.nozzle-handle', { rotation: 18, svgOrigin: '330 -41', duration: 0.3 })
          .to('.stream-a', { strokeDashoffset: 0, duration: 0.35, ease: 'power1.in' })
          .to('.layer-a', { autoAlpha: 1, scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)' }, '-=0.08')
          .to('.stream-a', { strokeDashoffset: -400, duration: 0.3, ease: 'power1.out' }, '<0.15')
          .to('.stream-b', { strokeDashoffset: 0, duration: 0.35, ease: 'power1.in' })
          .to('.layer-b', { autoAlpha: 1, scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)' }, '-=0.08')
          .to('.stream-b', { strokeDashoffset: -400, duration: 0.3, ease: 'power1.out' }, '<0.15')
          .to('.stream-c', { strokeDashoffset: 0, duration: 0.35, ease: 'power1.in' })
          .to('.layer-c', { autoAlpha: 1, scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)' }, '-=0.08')
          .to('.stream-c', { strokeDashoffset: -400, duration: 0.3, ease: 'power1.out' }, '<0.15')
          .to('.nozzle-handle', { rotation: 0, svgOrigin: '330 -41', duration: 0.25 })
          .to({}, { duration: 0.8 })
          // Scene 2: toppings
          .to('.cap-flavors', { autoAlpha: 0, y: -30, duration: 0.4 })
          .to('.cap-toppings', { autoAlpha: 1, y: 0, duration: 0.5 }, '<0.15')
          .to('.topping', { y: 0, autoAlpha: 1, rotation: 0, duration: 0.8, stagger: { each: 0.045, from: 'random' }, ease: 'bounce.out' }, '<')
          .to('.layer-a', { scaleY: 0.94, scaleX: 1.04, duration: 0.15, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '-=0.35')
          .to({}, { duration: 0.8 })
          // Scene 3: every layer, labelled
          .to('.cap-toppings', { autoAlpha: 0, y: -30, duration: 0.4 })
          .to('.nozzle', { y: -180, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '<')
          .to('.cup-all', { x: -100, duration: 0.6 }, '<')
          .to('.layer-cup', { y: 60, duration: 0.6 }, '<')
          .to('.layer-b', { y: -40, duration: 0.6 }, '<')
          .to('.layer-c', { y: -90, duration: 0.6 }, '<')
          .to('.layer-t', { y: -200, duration: 0.6 }, '<')
          .to('.cap-layers', { autoAlpha: 1, y: 0, duration: 0.5 }, '<0.2')
          .to('.label', { autoAlpha: 1, duration: 0.3, stagger: 0.08 }, '<0.2')
          .to('.label-line', { scaleX: 1, duration: 0.3, stagger: 0.08 }, '<')
          .to({}, { duration: 1 })
          // Scene 4: close it up, invite them in
          .to('.label', { autoAlpha: 0, duration: 0.3 })
          .to('.cap-layers', { autoAlpha: 0, y: -30, duration: 0.4 }, '<')
          .to(['.layer-cup', '.layer-b', '.layer-c', '.layer-t'], { y: 0, duration: 0.6, ease: 'power3.inOut' }, '<')
          .to('.cup-all', { x: 0, duration: 0.6 }, '<')
          .to('.cap-visit', { autoAlpha: 1, y: 0, duration: 0.5 }, '-=0.2')
          .to('.cup-all', { keyframes: { rotation: [0, -5, 5, -3, 2, 0] }, transformOrigin: '50% 100%', duration: 0.7, ease: 'sine.inOut' }, '<')
          .to({}, { duration: 1.2 })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  )

  if (reduced) return <StaticStory />

  return (
    <section ref={root} id="top" className="relative h-[560svh]" aria-label="Build your cup">
      <div className="tile-wall sticky top-0 h-svh overflow-hidden text-white">
        {wide && (
          <Suspense fallback={null}>
            <Sprinkles className="absolute inset-0" />
          </Suspense>
        )}
        <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr] px-6 pt-24 pb-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1 md:items-center md:pt-16">
          {/* captions: one idea per scene */}
          <div className="relative h-56 sm:h-64 md:h-80">
            <div className="cap cap-intro absolute inset-x-0 top-0">
              <SplitText
                text="Build your cup."
                tag="h1"
                trigger="load"
                effect="pop"
                splitType="chars"
                delay={40}
                textAlign="left"
                className="font-heading text-5xl leading-none font-semibold sm:text-7xl lg:text-8xl"
              />
              <p className="mt-5 max-w-md text-lg text-white/90 sm:text-xl">
                Homemade froyo at {business.name}, Fountain Valley. Scroll to fill it up.
              </p>
            </div>
            <div className="cap cap-flavors absolute inset-x-0 top-0">
              <h2 className="font-heading text-4xl leading-tight font-semibold sm:text-6xl">Pick your flavors.</h2>
              <p className="mt-4 max-w-md text-lg text-white/90 sm:text-xl">
                Twenty homemade flavors on rotation. Plain tart, taro and mango tonight. Mix as many as you like.
              </p>
            </div>
            <div className="cap cap-toppings absolute inset-x-0 top-0">
              <h2 className="font-heading text-4xl leading-tight font-semibold sm:text-6xl">Pile on toppings.</h2>
              <p className="mt-4 max-w-md text-lg text-white/90 sm:text-xl">
                Fresh-cut fruit, coconut jelly, cheesecake bites, hot fudge, sprinkles. The bar has everything.
              </p>
            </div>
            <div className="cap cap-layers absolute inset-x-0 top-0">
              <h2 className="font-heading text-4xl leading-tight font-semibold sm:text-6xl">Every layer is your call.</h2>
              <p className="mt-4 max-w-md text-lg text-white/90 sm:text-xl">It’s self-serve and priced by weight, so build it exactly how you want.</p>
            </div>
            <div className="cap cap-visit absolute inset-x-0 top-0">
              <h2 className="font-heading text-4xl leading-tight font-semibold sm:text-6xl">Come build yours.</h2>
              <p className="mt-4 mb-6 text-lg text-white/90 sm:text-xl">
                {business.address.line1}, Fountain Valley. Open today {todayHours}.
              </p>
              <CallButtons />
            </div>
          </div>

          {/* the cup */}
          <div className="relative h-full min-h-0 md:h-[78svh]">
            <Cup />
          </div>
        </div>
      </div>
    </section>
  )
}
