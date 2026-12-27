import { useRef } from 'react'
import CountUp from '@/components/CountUp'
import ScrollVelocity from '@/components/ScrollVelocity'
import { business } from '@/data/business'
import { useReducedMotion, useReveal } from '@/hooks/motion'

export default function About() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useReveal(root)

  return (
    <section ref={root} id="about" className="bg-white">
      {/* scrolling ribbon */}
      <div className="bg-tangerine py-4 text-ink">
        {reduced ? (
          <p className="px-4 text-center font-heading text-xl font-semibold sm:text-2xl">{business.marquee.join(' · ')}</p>
        ) : (
          <ScrollVelocity
            texts={[business.marquee.join('  ✦  ') + '  ✦  ']}
            velocity={40}
            numCopies={4}
            fontSize="clamp(1.5rem, 3vw, 2.25rem)"
            fontWeight={600}
            scrollerStyle={{ fontFamily: "var(--font-heading)" }}
          />
        )}
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p data-reveal className="text-sm font-bold tracking-widest text-coral-deep uppercase">Our story</p>
          <h2 data-reveal className="mt-3 font-heading text-4xl font-semibold text-ink sm:text-5xl">
            Fountain Valley’s homemade froyo spot
          </h2>
          {business.about.map((p, i) => (
            <p key={i} data-reveal data-reveal-delay={0.1 * (i + 1)} className="mt-5 text-lg leading-relaxed text-ink/75">
              {p}
            </p>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
          {business.stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              data-reveal-delay={0.1 * i}
              className="rounded-3xl bg-peach/60 p-6 text-center md:text-left"
            >
              <p className="font-heading text-5xl font-semibold text-coral-deep">
                {reduced ? s.value.toLocaleString() : <CountUp to={s.value} separator="," duration={2} />}
                {s.suffix}
              </p>
              <p className="mt-1 font-semibold text-ink/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
