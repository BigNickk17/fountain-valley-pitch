import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { business } from '@/data/business'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Menu from '@/sections/Menu'
import Gallery from '@/sections/Gallery'
import Reviews from '@/sections/Reviews'
import Location from '@/sections/Location'
import Footer from '@/sections/Footer'

const links = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Flavors' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="flex h-7 items-center justify-center truncate bg-leaf px-4 text-xs font-semibold text-white">
        Concept preview<span className="hidden sm:inline">&nbsp;— a website design idea for {business.name}</span>
      </div>
      <header
        className={`fixed inset-x-0 top-7 z-50 transition-all ${scrolled ? 'top-0 bg-cream/90 shadow-sm backdrop-blur' : ''}`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-heading text-xl font-semibold text-ink">{business.name}</a>
          <ul className="hidden gap-7 font-bold text-ink/70 md:flex">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-coral-deep">{l.label}</a></li>
            ))}
          </ul>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-coral-deep px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            <Phone className="size-4" /> <span className="hidden sm:inline">Call now</span>
          </a>
        </nav>
      </header>
      <main>
        <Hero />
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
