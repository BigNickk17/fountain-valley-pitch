import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'motion/react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import ClickSpark from '@/components/ClickSpark'
import { sprinklePop, SPRINKLES } from '@/lib/pop'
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
  // the curtain only plays for moves between pages, not on the first visit (adjusted during render, before paint)
  const [prevPath, setPrevPath] = useState(pathname)
  const [navigated, setNavigated] = useState(false)
  if (pathname !== prevPath) {
    setPrevPath(pathname)
    setNavigated(true)
  }
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // AOS for the simple reveals on inner pages (off entirely with reduced motion)
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-back', offset: 60, disable: reduced })
  }, [reduced])

  // header slides away while scrolling down and comes back on the way up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // new page: close the menu, jump to the top, re-measure scroll animations, set the title
  useEffect(() => {
    setOpen(false)
    scrollToTop()
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
    document.title = pages.find((p) => p.to === path)?.title ?? `Page not found · ${business.name}`
    setHidden(false)
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      AOS.refreshHard()
    })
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
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur transition-[transform,box-shadow] duration-300 ease-out ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${hidden && !open ? 'shadow-none' : scrolled ? 'shadow-lg shadow-ink/10' : 'shadow-sm'}`}
      >
        <div className="flex h-7 items-center justify-center truncate bg-leaf px-4 text-xs font-semibold text-white">
          Concept preview<span className="hidden sm:inline">: a website design idea for {business.name}</span>
        </div>
        <nav aria-label="Main" className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 ${scrolled ? 'py-1.5' : 'py-2.5'} transition-[padding] duration-300 sm:px-6`}>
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
              onClick={sprinklePop}
              className="squish inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-coral-deep px-4 text-sm font-bold text-white transition hover:-translate-y-0.5"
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
        <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-ink/10 bg-cream md:hidden"
            initial={reduced ? false : { height: 0 }}
            animate={{ height: 'auto' }}
            exit={reduced ? undefined : { height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 font-heading text-2xl font-semibold text-ink">
              {pages.map((p, i) => (
                <motion.li key={p.to} initial={reduced ? false : { x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 + i * 0.05 }}>
                  <NavLink
                    to={p.to}
                    end
                    className={({ isActive }) => `block rounded-2xl px-4 py-3 ${isActive ? 'bg-peach text-coral-deep' : 'hover:bg-white'}`}
                  >
                    {p.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
        </AnimatePresence>
      </header>
      {/* page change: a tile curtain with a drippy edge lifts off the new page */}
      {!reduced && navigated && (
        <motion.div
          key={pathname}
          aria-hidden
          className="tile-wall pointer-events-none fixed inset-0 z-[55] grid place-items-center"
          initial={{ y: '0%' }}
          animate={{ y: '-115%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        >
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 top-full h-[12vh] w-full text-tile-deep" fill="currentColor">
            <path d="M0 0h1440v28c-40 0-50 70-90 70s-40-52-80-52-48 86-96 86-44-74-92-74-36 40-80 40-52-60-100-60-46 92-96 92-40-58-84-58-46 30-90 30-50-62-98-62-46 80-96 80-40-48-84-48-52 54-100 54-44-70-92-70-40 36-80 36-48-46-92-46V0Z" />
          </svg>
          <motion.span
            className="font-heading text-4xl font-semibold text-white sm:text-6xl"
            initial={{ scale: 0.6, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14 }}
          >
            {pages.find((p) => p.to === (pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname))?.label ?? 'Oops'}
          </motion.span>
        </motion.div>
      )}
      <ClickSpark sparkColor={SPRINKLES} sparkSize={9} sparkRadius={22} sparkCount={9} duration={450} shape="line" disabled={reduced} className="!h-auto">
        <main id="main">
          <motion.div key={pathname} initial={reduced || !navigated ? false : { y: 40 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}>
            <Suspense fallback={<div className="tile-wall min-h-svh" />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </main>
      </ClickSpark>
      <Footer />
    </>
  )
}
