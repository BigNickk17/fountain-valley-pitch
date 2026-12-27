import { Link } from 'react-router-dom'
import { business } from '@/data/business'

const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
const todayHours = business.hours.find((h) => h.day === todayName)?.time ?? ''

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/parties', label: 'Parties' },
  { to: '/about', label: 'About & visit' },
]

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pt-14 pb-10 text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
        <div>
          <p className="font-heading text-2xl font-semibold text-white">{business.name}</p>
          <p className="mt-2">
            {business.address.line1}
            <br />
            {business.address.line2}
          </p>
          <a href={business.phoneHref} className="mt-1 inline-block font-bold text-white underline-offset-4 hover:underline">
            {business.phone}
          </a>
        </div>
        <div>
          <p className="font-heading text-lg font-semibold text-white">Open today</p>
          <p className="mt-1">{todayHours}</p>
          <p className="mt-3 text-sm text-white/70">Mon–Thu 11 AM–9 PM, Fri–Sun 11 AM–10 PM</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/15 pt-6 text-sm text-white/65">
        A concept design prepared for {business.name}. This is a demo, not the shop’s official website.
      </p>
    </footer>
  )
}
