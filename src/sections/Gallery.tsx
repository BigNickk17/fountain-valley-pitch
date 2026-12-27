import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { business } from '@/data/business'

export default function Gallery() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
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
        <h2 className="font-heading text-4xl font-semibold text-ink sm:text-5xl">A little taste</h2>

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
