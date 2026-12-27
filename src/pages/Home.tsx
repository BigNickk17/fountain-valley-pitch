import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import { business, directionsUrl } from '@/data/business'
import CupStory from '@/sections/CupStory'
import About from '@/sections/About'
import Reviews from '@/sections/Reviews'

const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
const todayHours = business.hours.find((h) => h.day === todayName)?.time ?? ''

function FeaturedFlavors() {
  const flavors = business.featured
    .map((name) => business.menu[0].items.find((i) => i.name === name))
    .filter((i) => i !== undefined)

  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-heading text-4xl font-semibold text-ink sm:text-5xl">Guest favorites</h2>
          <Link to="/menu" className="font-bold text-leaf underline decoration-2 underline-offset-4">
            See the full menu
          </Link>
        </div>
        <ul className="tile-wall mt-10 grid gap-3 rounded-[2rem] p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          {flavors.map((item) => (
            <li key={item.name} className="rounded-xl bg-coral-deep px-5 py-4 text-white shadow-md">
              <p className="font-heading text-xl font-semibold">{item.name}</p>
              <p className="mt-0.5 text-white/85">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function VisitStrip() {
  return (
    <section className="bg-tangerine px-6 py-14 text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Open today, {todayHours}</h2>
          <p className="mt-2 text-lg">
            {business.address.line1}, Fountain Valley.{' '}
            <Link to="/about" className="font-bold underline decoration-2 underline-offset-4">Hours, parking and FAQ</Link>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={business.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-lg font-bold text-white">
            <Phone className="size-5" /> Call {business.phone}
          </a>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-6 text-lg font-bold">
            <MapPin className="size-5" /> Get directions
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <CupStory />
      <About />
      <FeaturedFlavors />
      <Reviews />
      <VisitStrip />
    </>
  )
}
