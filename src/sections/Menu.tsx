import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { business } from '@/data/business'

export default function Menu() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  // motion that answers the tab click: the new items settle in
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.menu-item', { autoAlpha: 0, y: 14, stagger: 0.04, duration: 0.35, ease: 'power2.out' })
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
        <h2 className="font-heading text-4xl font-semibold text-ink sm:text-5xl">What’s on the machines</h2>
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
              className={`min-h-11 rounded-full px-5 font-bold transition focus-visible:ring-4 focus-visible:ring-leaf/40 focus-visible:outline-none ${
                i === active ? 'bg-leaf text-white' : 'text-ink/70 hover:text-leaf'
              }`}
            >
              {c.category}
            </button>
          ))}
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
          {isFlavors ? (
            // flavors look like the pink labels above the shop's yogurt machines
            <ul className="tile-wall grid gap-3 rounded-[2rem] p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              {current.items.map((item) => (
                <li key={item.name} className="menu-item rounded-xl bg-coral-deep px-5 py-4 text-white shadow-md">
                  <p className="font-heading text-xl font-semibold">{item.name}</p>
                  <p className="mt-0.5 text-white/85">{item.desc}</p>
                </li>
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
