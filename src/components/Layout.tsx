import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Menu as MenuIcon, Phone, X } from 'lucide-react'
import { business } from '@/data/business'
import { useReducedMotion } from '@/hooks/motion'
import { scrollToTop, useSmoothScroll } from '@/hooks/smooth'
import Footer from '@/sections/Footer'

export const pages = [
  { to: '/', label: 'Home', title: `${business.name} · Homemade froyo in Fountain Valley` },
  { to: '/menu', label: 'Menu', title: `Menu · ${business.name}` },
  { to: '/parties', label: 'Parties', title: `Parties & groups · ${business.name}` },
  { to: '/about', label: 'About & visit', title: `About & visit · ${business.name}` },
]

export default function Layout() {
  const reduced = useReducedMotion()
  useSmoothScroll(!reduced)
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  // new page: close the menu, jump to the top, re-measure scroll animations, set the title
  useEffect(() => {
    setOpen(false)
    scrollToTop()
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
    document.title = pages.find((p) => p.to === path)?.title ?? `Page not found · ${business.name}`
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 transition hover:text-coral-deep ${isActive ? 'bg-peach text-coral-deep' : ''}`

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-white px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 shadow-sm backdrop-blur">
        <div className="flex h-7 items-center justify-center truncate bg-leaf px-4 text-xs font-semibold text-white">
          Concept preview<span className="hidden sm:inline">: a website design idea for {business.name}</span>
        </div>
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <Link to="/" className="font-heading text-xl font-semibold text-ink">{business.name}</Link>
          <ul className="hidden items-center gap-1 font-bold text-ink/75 md:flex">
            {pages.map((p) => (
              <li key={p.to}>
                <NavLink to={p.to} end className={linkClass}>{p.label}</NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.name}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-coral-deep px-4 text-sm font-bold text-white transition hover:-translate-y-0.5"
            >
              <Phone className="size-4" /> <span className="hidden sm:inline">Call</span>
            </a>
            <button
              ref={menuButton}
              type="button"
              className="grid size-11 place-items-center rounded-full text-ink hover:bg-peach md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </nav>
        {open && (
          <div id="mobile-menu" className="border-t border-ink/10 bg-cream md:hidden">
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 font-heading text-2xl font-semibold text-ink">
              {pages.map((p) => (
                <li key={p.to}>
                  <NavLink
                    to={p.to}
                    end
                    className={({ isActive }) => `block rounded-2xl px-4 py-3 ${isActive ? 'bg-peach text-coral-deep' : 'hover:bg-white'}`}
                  >
                    {p.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
