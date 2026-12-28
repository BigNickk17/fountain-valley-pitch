import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'

// inner pages load on demand, and are fetched in the background once the home page is idle
const loadMenu = () => import('@/pages/MenuPage')
const loadParties = () => import('@/pages/Parties')
const loadAbout = () => import('@/pages/AboutVisit')
const MenuPage = lazy(loadMenu)
const Parties = lazy(loadParties)
const AboutVisit = lazy(loadAbout)
const NotFound = lazy(() => import('@/pages/NotFound'))

if (typeof window !== 'undefined') {
  const prefetch = () => [loadMenu, loadParties, loadAbout].forEach((l) => l())
  window.addEventListener('load', () => ('requestIdleCallback' in window ? requestIdleCallback(prefetch) : setTimeout(prefetch, 1500)), { once: true })
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="parties" element={<Parties />} />
          <Route path="about" element={<AboutVisit />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
