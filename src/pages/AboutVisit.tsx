import { Plus } from 'lucide-react'
import { business } from '@/data/business'
import PageHeader from '@/components/PageHeader'
import Gallery from '@/sections/Gallery'
import Location from '@/sections/Location'

export default function AboutVisit() {
  return (
    <>
      <PageHeader title="About & visit">
        A family-run froyo shop on Brookhurst Street, under new management since 2025.
      </PageHeader>

      <section className="bg-cream px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">Our story</h2>
            {business.about.map((p, i) => (
              <p key={i} className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/80">{p}</p>
            ))}
          </div>
          <ul className="self-start space-y-3 rounded-[2rem] bg-white p-8 ring-1 ring-ink/10">
            {business.goodToKnow.map((item, i) => (
              <li key={item} data-aos="fade-left" data-aos-delay={i * 70} className="border-b border-ink/10 pb-3 text-lg text-ink/80 last:border-0 last:pb-0">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Gallery />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-4xl font-semibold text-ink sm:text-5xl">Questions</h2>
          <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {business.faq.map((f, i) => (
              <details key={f.q} className="faq group py-2" data-aos="fade-right" data-aos-delay={i * 60}>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-heading text-xl font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-6 shrink-0 text-coral-deep transition duration-300 group-open:rotate-[135deg] group-open:scale-110" aria-hidden />
                </summary>
                <p className="pb-4 text-lg text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Location />
    </>
  )
}
