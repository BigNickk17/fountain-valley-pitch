import { useRef, useState, type FormEvent } from 'react'
import { Cake, Gift, Phone, Users } from 'lucide-react'
import { gsap } from 'gsap'
import confetti from 'canvas-confetti'
import { business } from '@/data/business'
import PageHeader from '@/components/PageHeader'
import Tilt from '@/components/Tilt'
import { sprinklePop, SPRINKLES } from '@/lib/pop'

const icons = [Cake, Users, Gift]

type Field = 'name' | 'phone' | 'date' | 'guests'
type Errors = Partial<Record<Field, string>>

const today = new Date().toISOString().slice(0, 10)

function validate(data: FormData): Errors {
  const errors: Errors = {}
  const name = String(data.get('name') ?? '').trim()
  const phone = String(data.get('phone') ?? '').replace(/\D/g, '')
  const date = String(data.get('date') ?? '')
  const guests = Number(data.get('guests'))
  if (!name) errors.name = 'Enter your name.'
  if (phone.length < 10) errors.phone = 'Enter a 10-digit phone number so we can call you back.'
  if (!date) errors.date = 'Pick a date for your party.'
  else if (date < today) errors.date = 'Pick a date that hasn’t passed yet.'
  if (!guests || guests < 2) errors.guests = 'Enter how many guests, 2 or more.'
  return errors
}

function PartyForm() {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [checked, setChecked] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(new FormData(e.currentTarget))
    setErrors(found)
    const first = Object.keys(found)[0]
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (first) {
      setChecked(false)
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      // the fields that need fixing give a little head-shake
      if (!calm) {
        const bad = Object.keys(found).map((n) => form.current?.querySelector(`[name="${n}"]`)).filter(Boolean)
        gsap.fromTo(bad, { x: 0 }, { keyframes: { x: [0, -10, 9, -6, 4, 0] }, duration: 0.45, ease: 'power1.out' })
      }
    } else {
      setChecked(true)
      if (!calm) {
        const r = form.current?.querySelector('button[type=submit]')?.getBoundingClientRect()
        if (r) confetti({ particleCount: 90, spread: 80, startVelocity: 32, shapes: ['square'], colors: SPRINKLES, origin: { x: (r.left + r.width / 2) / innerWidth, y: r.top / innerHeight } })
      }
    }
  }

  const field = (name: Field) => ({
    name,
    id: `party-${name}`,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `party-${name}-error` : undefined,
    className: `mt-1.5 block min-h-12 w-full rounded-xl border-2 bg-white px-4 text-lg text-ink outline-none focus:border-leaf ${
      errors[name] ? 'border-coral-deep' : 'border-ink/15'
    }`,
  })

  const error = (name: Field) =>
    errors[name] && (
      <p id={`party-${name}-error`} className="mt-1 font-semibold text-coral-deep">
        {errors[name]}
      </p>
    )

  return (
    <form ref={form} noValidate onSubmit={onSubmit} data-aos="fade-up" className="rounded-[2rem] bg-white p-6 ring-1 ring-ink/10 sm:p-10">
      <h2 className="font-heading text-3xl font-semibold text-ink">Ask about a party</h2>
      <p className="mt-2 text-ink/70">Tell us a little about it and we’ll call you back to plan the details.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="party-name" className="font-bold text-ink">Your name</label>
          <input type="text" autoComplete="name" {...field('name')} />
          {error('name')}
        </div>
        <div>
          <label htmlFor="party-phone" className="font-bold text-ink">Phone</label>
          <input type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
          {error('phone')}
        </div>
        <div>
          <label htmlFor="party-date" className="font-bold text-ink">Party date</label>
          <input type="date" min={today} {...field('date')} />
          {error('date')}
        </div>
        <div>
          <label htmlFor="party-guests" className="font-bold text-ink">Number of guests</label>
          <input type="number" min={2} inputMode="numeric" {...field('guests')} />
          {error('guests')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="party-notes" className="font-bold text-ink">
            Anything else? <span className="font-normal text-ink/60">(optional)</span>
          </label>
          <textarea
            id="party-notes"
            name="notes"
            rows={4}
            className="mt-1.5 block w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 text-lg text-ink outline-none focus:border-leaf"
          />
        </div>
      </div>

      <button type="submit" className="squish mt-8 inline-flex min-h-12 items-center rounded-full bg-coral-deep px-8 text-lg font-bold text-white transition hover:-translate-y-0.5">
        Send party request
      </button>

      <div role="status" aria-live="polite">
        {checked && (
          <div className="mt-6 rounded-2xl bg-peach px-5 py-4 text-ink motion-safe:animate-in motion-safe:zoom-in-95 motion-safe:fade-in duration-300">
            <p className="font-bold">This is a demo, so your request was not sent.</p>
            <p className="mt-1">
              On the live site, it would go straight to the shop. For now, call{' '}
              <a href={business.phoneHref} className="font-bold text-coral-deep underline">{business.phone}</a> to plan a party.
            </p>
          </div>
        )}
      </div>
    </form>
  )
}

export default function Parties() {
  return (
    <>
      <PageHeader title="Parties & groups">
        Birthdays, team wins, class celebrations: a build-your-own froyo party is easy to plan and everyone gets exactly what they want.
      </PageHeader>

      <section className="bg-cream px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          {business.parties.map((p, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div key={p.title} data-aos="zoom-in-up" data-aos-delay={i * 120}>
                <Tilt max={8} className="group h-full rounded-[2rem] bg-white p-7 ring-1 ring-ink/10">
                  <Icon className="size-10 text-coral-deep transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" strokeWidth={1.8} style={{ transform: 'translateZ(40px)' }} />
                  <h2 className="mt-4 font-heading text-2xl font-semibold text-ink" style={{ transform: 'translateZ(24px)' }}>{p.title}</h2>
                  <p className="mt-2 text-lg text-ink/75">{p.text}</p>
                </Tilt>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-cream px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_1fr]">
          <PartyForm />
          <aside data-aos="fade-left" data-aos-delay="150" className="tile-wall self-start rounded-[2rem] p-8 text-white">
            <h2 className="font-heading text-2xl font-semibold">Rather talk it through?</h2>
            <p className="mt-2 text-white/90">Call the shop and ask for the manager. We’re open every day from 11 AM.</p>
            <a href={business.phoneHref} onClick={sprinklePop} className="squish mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-lg font-bold text-coral-deep">
              <Phone className="size-5" /> {business.phone}
            </a>
          </aside>
        </div>
      </section>
    </>
  )
}
