import { useRef } from 'react'
import { Clock, MapPin, Phone } from 'lucide-react'
import { business, directionsUrl, mapsEmbedUrl } from '@/data/business'
import { useReveal } from '@/hooks/motion'

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

export default function Location() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} id="visit" className="bg-peach/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p data-reveal className="text-sm font-bold tracking-widest text-coral-deep uppercase">Come say hi</p>
          <h2 data-reveal className="mt-3 font-heading text-4xl font-semibold text-ink sm:text-5xl">Visit us</h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <div data-reveal className="overflow-hidden rounded-3xl bg-white shadow-sm lg:col-span-3">
            <iframe
              title={`Map to ${business.name}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 lg:h-full lg:min-h-[28rem]"
            />
          </div>

          <div data-reveal data-reveal-delay={0.1} className="space-y-4 lg:col-span-2">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-heading text-xl font-semibold text-ink">
                <MapPin className="size-5 text-coral-deep" /> Address
              </h3>
              <p className="mt-2 text-ink/75">
                {business.address.line1}
                <br />
                {business.address.line2}
              </p>
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block font-bold text-leaf hover:underline">
                Get directions →
              </a>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-heading text-xl font-semibold text-ink">
                <Phone className="size-5 text-coral-deep" /> Call us
              </h3>
              <a href={business.phoneHref} className="mt-2 inline-block text-lg font-bold text-ink hover:text-coral-deep">
                {business.phone}
              </a>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-heading text-xl font-semibold text-ink">
                <Clock className="size-5 text-coral-deep" /> Hours
              </h3>
              <table className="mt-3 w-full text-left">
                <tbody>
                  {business.hours.map((h) => (
                    <tr key={h.day} className={h.day === today ? 'font-bold text-leaf' : 'text-ink/75'}>
                      <th scope="row" className="py-1 font-semibold">{h.day}</th>
                      <td className="py-1 text-right">{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
