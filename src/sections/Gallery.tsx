import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { business } from '@/data/business'
import RevealHeading from '@/components/RevealHeading'

export default function Gallery() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // each photo unmasks from its middle like a lid peeling back, the image settling as it opens
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((el, i) => {
          gsap.fromTo(el, { clipPath: 'inset(45% 45% 45% 45% round 2rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1rem)', duration: 1.1, ease: 'expo.out', delay: (i % 3) * 0.12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
          gsap.fromTo(el.querySelector('img'), { scale: 1.35, rotate: i % 2 ? 4 : -4 }, { scale: 1, rotate: 0, duration: 1.4, ease: 'expo.out', delay: (i % 3) * 0.12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        })
      })
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        // gentle parallax: alternate columns drift at different speeds
        gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: i % 3 === 1 ? 50 : 15 },
            {
              y: i % 3 === 1 ? -50 : -15,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          )
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="gallery" className="overflow-hidden bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <RevealHeading text="A little taste" effect="skew" split="chars" className="text-ink" />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {business.gallery.slice(0, 5).map((img, i) => (
            <figure
              key={img.src}
              className={`gallery-item overflow-hidden bg-peach ${i === 0 ? 'row-span-2 rounded-[2rem]' : 'aspect-[4/5] rounded-2xl'}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
            </figure>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/60">Stock photos for this concept. Real photos of the shop go here.</p>
      </div>
    </section>
  )
}
