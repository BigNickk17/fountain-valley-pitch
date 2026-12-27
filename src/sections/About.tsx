import { Check } from 'lucide-react'
import ScrollVelocity from '@/components/ScrollVelocity'
import { business } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'

export default function About() {
  const reduced = useReducedMotion()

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
          <h2 className="font-heading text-4xl font-semibold text-ink sm:text-5xl">Fountain Valley’s homemade froyo spot</h2>
          {business.about.map((p, i) => (
            <p key={i} className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/80">
              {p}
            </p>
          ))}
        </div>

        <div className="self-start rounded-[2rem] bg-white p-8 ring-1 ring-ink/10">
          <h3 className="font-heading text-2xl font-semibold text-ink">Good to know</h3>
          <ul className="mt-5 space-y-4">
            {business.goodToKnow.map((item) => (
              <li key={item} className="flex gap-3 text-lg text-ink/80">
                <Check className="mt-1 size-5 shrink-0 text-leaf" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
