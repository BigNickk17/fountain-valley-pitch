import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { motion } from 'motion/react'
import { business } from '@/data/business'
import RevealHeading from '@/components/RevealHeading'
import Tilt from '@/components/Tilt'

export default function Menu() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  // motion that answers the tab click: the new items settle in
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.menu-item', { autoAlpha: 0, y: 24, scale: 0.9, rotation: () => gsap.utils.random(-6, 6), stagger: { each: 0.04, from: 'random' }, duration: 0.5, ease: 'back.out(2)' })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  )

  const current = business.menu[active]
  const isFlavors = active === 0

  return (
    <section ref={root} id="menu" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <RevealHeading text="What’s on the machines" effect="wave" split="chars" className="text-ink" />
        <p className="mt-3 max-w-xl text-lg text-ink/70">{business.menuNote}</p>

        <div role="tablist" aria-label="Menu" className="mt-8 inline-flex flex-wrap gap-1 rounded-full bg-cream p-1.5">
          {business.menu.map((c, i) => (
            <button
              key={c.category}
              id={`tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="menu-panel"
              onClick={() => setActive(i)}
              className={`squish relative min-h-11 rounded-full px-5 font-bold transition-colors focus-visible:ring-4 focus-visible:ring-leaf/40 focus-visible:outline-none ${
                i === active ? 'text-white' : 'text-ink/70 hover:text-leaf'
              }`}
            >
              {i === active && (
                <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-leaf" transition={{ type: 'spring', stiffness: 420, damping: 30 }} />
              )}
              <span className="relative">{c.category}</span>
            </button>
          ))}
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
          {isFlavors ? (
            // flavors look like the pink labels above the shop's yogurt machines
            <ul className="tile-wall grid gap-3 rounded-[2rem] p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              {current.items.map((item) => (
                <Tilt as="li" key={item.name} max={12} className="menu-item rounded-xl bg-coral-deep px-5 py-4 text-white shadow-md">
                  <p className="font-heading text-xl font-semibold" style={{ transform: 'translateZ(30px)' }}>{item.name}</p>
                  <p className="mt-0.5 text-white/85" style={{ transform: 'translateZ(18px)' }}>{item.desc}</p>
                </Tilt>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {current.items.map((item) => (
                <li key={item.name} className="menu-item flex items-baseline gap-3 border-b border-ink/10 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-xl font-semibold text-ink">{item.name}</p>
                    <p className="text-ink/65">{item.desc}</p>
                  </div>
                  {item.price && <p className="font-heading text-xl font-semibold text-coral-deep">${item.price}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
