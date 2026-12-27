import { business, directionsUrl, mapsEmbedUrl } from '@/data/business'

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

export default function Location() {
  return (
    <section id="visit" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-4xl font-semibold text-ink sm:text-5xl">Find us on Brookhurst</h2>
        <p className="mt-3 text-lg text-ink/70">In the shopping center with Sam’s Club. Plenty of parking.</p>

        <div className="mt-10 grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/10 lg:grid-cols-[3fr_2fr]">
          <iframe
            title={`Map to ${business.name}`}
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-0 lg:h-full lg:min-h-[30rem]"
          />

          <div className="divide-y divide-ink/10 p-8">
            <div className="pb-6">
              <h3 className="font-heading text-xl font-semibold text-ink">Address</h3>
              <p className="mt-1 text-lg text-ink/80">
                {business.address.line1}
                <br />
                {business.address.line2}
              </p>
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block font-bold text-leaf underline decoration-2 underline-offset-4">
                Get directions
              </a>
            </div>
            <div className="py-6">
              <h3 className="font-heading text-xl font-semibold text-ink">Phone</h3>
              <a href={business.phoneHref} className="mt-1 inline-block text-lg font-bold text-coral-deep">
                {business.phone}
              </a>
            </div>
            <div className="pt-6">
              <h3 className="font-heading text-xl font-semibold text-ink">Hours</h3>
              <table className="mt-2 w-full text-left">
                <tbody>
                  {business.hours.map((h) => (
                    <tr key={h.day} className={h.day === today ? 'font-bold text-leaf' : 'text-ink/80'}>
                      <th scope="row" className="py-1 font-semibold">
                        {h.day}
                        {h.day === today && <span className="sr-only"> (today)</span>}
                      </th>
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
