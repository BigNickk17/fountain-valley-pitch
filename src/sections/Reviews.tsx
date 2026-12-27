import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import CountUp from '@/components/CountUp'
import { business } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <span key={i} className="relative inline-block size-6">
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

  return (
    <section id="reviews" className="tile-wall px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-heading text-4xl font-semibold sm:text-5xl">What guests say</h2>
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

        <div className="relative mt-10 rounded-[2rem] bg-tart px-6 pt-10 pb-14 text-ink shadow-xl sm:px-14">
          <Swiper
            modules={[A11y, Keyboard, Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={40}
            loop
            speed={reduced ? 0 : 500}
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            navigation={{ prevEl: '.rv-prev', nextEl: '.rv-next' }}
            a11y={{ prevSlideMessage: 'Previous review', nextSlideMessage: 'Next review' }}
            className="reviews-swiper"
          >
            {quotes.map((q) => (
              <SwiperSlide key={q.author}>
                <figure className="px-6 pb-4 sm:px-4">
                  <blockquote className="font-heading text-2xl leading-snug font-medium sm:text-3xl">“{q.text}”</blockquote>
                  <figcaption className="mt-6 text-ink/70">
                    <span className="font-bold text-ink">{q.author}</span>, on {source}, {q.date}
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="rv-prev absolute top-1/2 left-1 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink/60 hover:bg-cream hover:text-ink sm:left-3" aria-label="Previous review">
            <ChevronLeft className="size-6" />
          </button>
          <button className="rv-next absolute top-1/2 right-1 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink/60 hover:bg-cream hover:text-ink sm:right-3" aria-label="Next review">
            <ChevronRight className="size-6" />
          </button>
        </div>

        <p className="mt-8">
          <a href={url} target="_blank" rel="noreferrer" className="font-bold underline decoration-2 underline-offset-4 hover:text-tangerine">
            Read all {count} reviews on {source}
          </a>
        </p>
      </div>
    </section>
  )
}
