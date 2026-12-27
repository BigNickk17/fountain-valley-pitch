import { Phone } from 'lucide-react'
import { business } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'
import { useSmoothScroll } from '@/hooks/smooth'
import CupStory from '@/sections/CupStory'
import About from '@/sections/About'
import Menu from '@/sections/Menu'
import Gallery from '@/sections/Gallery'
import Reviews from '@/sections/Reviews'
import Location from '@/sections/Location'
import Footer from '@/sections/Footer'

const links = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Flavors' },
  { href: '#gallery', label: 'Photos' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export default function App() {
  const reduced = useReducedMotion()
  useSmoothScroll(!reduced)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 shadow-sm backdrop-blur">
        <div className="flex h-7 items-center justify-center truncate bg-leaf px-4 text-xs font-semibold text-white">
          Concept preview<span className="hidden sm:inline">: a website design idea for {business.name}</span>
        </div>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#top" className="font-heading text-xl font-semibold text-ink">{business.name}</a>
          <ul className="hidden gap-7 font-bold text-ink/75 md:flex">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-coral-deep">{l.label}</a></li>
            ))}
          </ul>
          <a
            href={business.phoneHref}
            aria-label={`Call ${business.name}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-coral-deep px-4 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            <Phone className="size-4" /> <span className="hidden sm:inline">Call</span>
          </a>
        </nav>
      </header>
      <main>
        <CupStory />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </>
  )
}
