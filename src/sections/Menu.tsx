import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { business } from '@/data/business'
import { useReveal } from '@/hooks/motion'

export default function Menu() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useReveal(root)

  // animate cards each time the tab changes
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.menu-card', { autoAlpha: 0, y: 20, scale: 0.97, stagger: 0.07, duration: 0.45, ease: 'back.out(1.6)' })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  )

  const current = business.menu[active]

  return (
    <section ref={root} id="menu" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p data-reveal className="text-sm font-bold tracking-widest text-coral-deep uppercase">What we serve</p>
          <h2 data-reveal className="mt-3 font-heading text-4xl font-semibold text-ink sm:text-5xl">Flavors &amp; toppings</h2>
        </div>

        <div data-reveal role="tablist" aria-label="Menu categories" className="mt-10 flex flex-wrap justify-center gap-2">
          {business.menu.map((c, i) => (
            <button
              key={c.category}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 font-bold transition focus-visible:ring-4 focus-visible:ring-leaf/40 focus-visible:outline-none ${
                i === active ? 'bg-leaf text-white shadow-md' : 'bg-white text-ink/70 hover:text-leaf'
              }`}
            >
              {c.category}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-10 grid gap-4 sm:grid-cols-2">
          {current.items.map((item) => (
            <article
              key={item.name}
              className="menu-card flex items-start justify-between gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <h3 className="font-heading text-xl font-semibold text-ink">{item.name}</h3>
                <p className="mt-1 text-ink/65">{item.desc}</p>
              </div>
              {item.price && (
                <p className="shrink-0 rounded-full bg-peach px-3 py-1 font-heading text-lg font-semibold text-coral-deep">
                  ${item.price}
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-ink/60">{business.menuNote}</p>
      </div>
    </section>
  )
}
