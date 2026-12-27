import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { business } from '@/data/business'
import { useReveal } from '@/hooks/motion'

export default function Gallery() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        // gentle parallax: alternate columns drift at different speeds
        gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: i % 3 === 1 ? 60 : 20 },
            {
              y: i % 3 === 1 ? -60 : -20,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="gallery" className="overflow-hidden bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p data-reveal className="text-sm font-bold tracking-widest text-coral-deep uppercase">A little taste</p>
          <h2 data-reveal className="mt-3 font-heading text-4xl font-semibold text-ink sm:text-5xl">Gallery</h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {business.gallery.map((img) => (
            <figure key={img.src} className="gallery-item overflow-hidden rounded-3xl bg-peach shadow-sm">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </figure>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/50">Stock photos for this concept. Real photos of the shop go here.</p>
      </div>
    </section>
  )
}
