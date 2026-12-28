import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import RevealHeading from '@/components/RevealHeading'
import ScrollVelocity from '@/components/ScrollVelocity'
import { business } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'

export default function About() {
  const reduced = useReducedMotion()
  const list = useRef<HTMLUListElement>(null)

  // each check draws itself, then its line slides in
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.draw-check', { strokeDasharray: 24, strokeDashoffset: 24 })
        gsap.set('.check-text', { x: -12, autoAlpha: 0 })
        gsap.set('.check-dot', { scale: 0, transformOrigin: '50% 50%' })
        const tl = gsap.timeline({ scrollTrigger: { trigger: list.current, start: 'top 80%', once: true } })
        gsap.utils.toArray<HTMLElement>('.check-row').forEach((row, i) => {
          tl.to(row.querySelector('.check-dot'), { scale: 1, duration: 0.3, ease: 'back.out(3)' }, i * 0.14)
            .to(row.querySelector('.draw-check'), { strokeDashoffset: 0, duration: 0.3, ease: 'power2.out' }, '>-0.1')
            .to(row.querySelector('.check-text'), { x: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, '<')
        })
      })
      return () => mm.revert()
    },
    { scope: list },
  )

  return (
    <section id="about" className="bg-cream">
      {/* scrolling ribbon */}
      <div className="bg-tangerine py-4 text-ink">
        {reduced ? (
          <p className="px-4 text-center font-heading text-xl font-semibold sm:text-2xl">{business.marquee.join(', ')}</p>
        ) : (
          <ScrollVelocity
            texts={[business.marquee.join('  ✦  ') + '  ✦  ']}
            velocity={40}
            numCopies={4}
            fontSize="clamp(1.5rem, 3vw, 2.25rem)"
            fontWeight={600}
            scrollerStyle={{ fontFamily: 'var(--font-heading)' }}
          />
        )}
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1.2fr_1fr]">
        <div>
          <RevealHeading text="Fountain Valley’s homemade froyo spot" effect="rise" className="text-ink" />
          {business.about.map((p, i) => (
            <p key={i} className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/80">
              {p}
            </p>
          ))}
        </div>

        <div className="self-start rounded-[2rem] bg-white p-8 ring-1 ring-ink/10">
          <h3 className="font-heading text-2xl font-semibold text-ink">Good to know</h3>
          <ul ref={list} className="mt-5 space-y-4">
            {business.goodToKnow.map((item) => (
              <li key={item} className="check-row flex gap-3 text-lg text-ink/80">
                <svg viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0" aria-hidden>
                  <circle className="check-dot" cx="12" cy="12" r="11" fill="#e7f0e6" />
                  <path className="draw-check" d="M6.5 12.5 l3.6 3.6 l7.4 -8" fill="none" stroke="#2e6b3f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="check-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
