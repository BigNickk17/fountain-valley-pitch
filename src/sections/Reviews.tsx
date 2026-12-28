import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ChevronLeft, ChevronRight, Hand, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectCards, Keyboard, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-cards'
import RevealHeading from '@/components/RevealHeading'
import CountUp from '@/components/CountUp'
import { business } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <span key={i} className="star relative inline-block size-6">
            <Star className="absolute inset-0 size-6 text-white/25" fill="currentColor" strokeWidth={0} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="size-6 text-tangerine" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        )
      })}
    </div>
  )
}

export default function Reviews() {
  const reduced = useReducedMotion()
  const { rating, count, source, url, quotes } = business.reviews
  const root = useRef<HTMLElement>(null)

  // stars pop in one at a time as the rating counts up
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.star', {
          scale: 0,
          rotation: -120,
          transformOrigin: '50% 50%',
          duration: 0.5,
          ease: 'back.out(2.5)',
          stagger: 0.12,
          delay: 0.3,
          scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="reviews" className="tile-wall overflow-hidden px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealHeading text="What guests say" effect="blur" />
          <div className="flex items-center gap-3" aria-label={`Rated ${rating} out of 5 from ${count} reviews on ${source}`}>
            <span className="font-heading text-4xl font-semibold">
              {reduced ? rating.toFixed(1) : <CountUp to={rating} decimals={1} duration={1.5} />}
            </span>
            <div>
              <Stars rating={rating} />
              <p className="text-sm text-white/85">
                {count} reviews on {source}
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-12 max-w-2xl px-12 sm:px-16">
          <Swiper
            modules={[A11y, EffectCards, Keyboard, Navigation, Pagination]}
            effect="cards"
            cardsEffect={{ perSlideOffset: 9, perSlideRotate: 3, slideShadows: false }}
            grabCursor
            rewind
            speed={reduced ? 0 : 550}
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            navigation={{ prevEl: '.rv-prev', nextEl: '.rv-next' }}
            a11y={{ prevSlideMessage: 'Previous review', nextSlideMessage: 'Next review' }}
            className="reviews-swiper"
          >
            {quotes.map((q) => (
              <SwiperSlide key={q.author} className="rounded-[2rem] bg-tart text-ink shadow-xl even:bg-peach">
                <figure className="flex min-h-[19rem] flex-col justify-between px-7 pt-9 pb-12 sm:px-10">
                  <blockquote className="font-heading text-2xl leading-snug font-medium sm:text-3xl">“{q.text}”</blockquote>
                  <figcaption className="mt-6 text-ink/70">
                    <span className="font-bold text-ink">{q.author}</span> on {source}, {q.date}
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="rv-prev squish absolute top-1/2 left-0 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30" aria-label="Previous review">
            <ChevronLeft className="size-6" />
          </button>
          <button className="rv-next squish absolute top-1/2 right-0 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30" aria-label="Next review">
            <ChevronRight className="size-6" />
          </button>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/80" aria-hidden>
          <Hand className="size-4 motion-safe:animate-bounce" /> Drag the cards
        </p>

        <p className="mt-6">
          <a href={url} target="_blank" rel="noreferrer" className="font-bold underline decoration-2 underline-offset-4 hover:text-tangerine">
            Read all {count} reviews on {source}
          </a>
        </p>
      </div>
    </section>
  )
}
