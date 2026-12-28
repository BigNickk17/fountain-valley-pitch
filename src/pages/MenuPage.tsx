import { business } from '@/data/business'
import PageHeader from '@/components/PageHeader'
import Menu from '@/sections/Menu'

export default function MenuPage() {
  return (
    <>
      <PageHeader title="Menu" toppings>
        About 20 homemade froyo flavors on rotation, a topping bar with everything, plus handmade shakes, juices, smoothies and açaí bowls.
      </PageHeader>

      <section className="bg-cream px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">How self-serve works</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {business.howItWorks.map((step, i) => (
              <li key={step.title} className="flex gap-4" data-aos="flip-up" data-aos-delay={i * 150}>
                <span className="grid size-12 transition-transform duration-500 hover:rotate-[360deg] shrink-0 place-items-center rounded-full bg-coral-deep font-heading text-2xl font-semibold text-white" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-ink/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Menu />

      <section className="bg-white px-6 pb-20">
        <p data-aos="fade-up" className="mx-auto max-w-5xl rounded-2xl bg-cream px-6 py-5 text-ink/80">
          Nutrition and ingredient details for every flavor are available in store. Flavors change often, so call ahead if you’re after a favorite.
        </p>
      </section>
    </>
  )
}
