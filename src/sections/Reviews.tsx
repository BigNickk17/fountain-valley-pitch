import { useRef } from 'react'
import { Quote, Star } from 'lucide-react'
import { business } from '@/data/business'
import { useReveal } from '@/hooks/motion'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <span key={i} className="relative inline-block size-7">
            <Star className="absolute inset-0 size-7 text-ink/15" fill="currentColor" strokeWidth={0} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="size-7 text-tangerine" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        )
      })}
    </div>
  )
}

export default function Reviews() {
  const root = useRef<HTMLElement>(null)
  const { rating, count, source, url, quotes } = business.reviews
  useReveal(root)

  return (
    <section ref={root} id="reviews" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p data-reveal className="text-sm font-bold tracking-widest text-coral-deep uppercase">Guests are saying</p>
          <h2 data-reveal className="mt-3 font-heading text-4xl font-semibold text-ink sm:text-5xl">Reviews</h2>
          <div data-reveal className="mt-6 inline-flex flex-col items-center gap-2 rounded-3xl bg-white px-8 py-5 shadow-sm">
            <Stars rating={rating} />
            <p className="font-semibold text-ink/75">
              <span className="font-heading text-2xl text-ink">{rating.toFixed(1)}</span> from {count} reviews on {source}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <figure
              key={q.author}
              data-reveal
              data-reveal-delay={0.08 * (i % 3)}
              className="flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5"
            >
              <Quote className="size-7 text-coral" />
              <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-ink/80">“{q.text}”</blockquote>
              <figcaption className="mt-5 text-sm font-bold text-ink/60">
                {q.author} · {source}, {q.date}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 text-center">
          <a href={url} target="_blank" rel="noreferrer" className="font-bold text-leaf hover:underline">
            Read all reviews on {source} →
          </a>
        </p>
      </div>
    </section>
  )
}
