import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="tile-wall flex min-h-[80svh] items-center px-6 pt-32 pb-20 text-white">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-heading text-5xl font-semibold sm:text-6xl">This cup is empty.</h1>
        <p className="mt-4 text-xl text-white/90">We couldn’t find that page. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-lg font-bold text-coral-deep">Home</Link>
          <Link to="/menu" className="inline-flex min-h-12 items-center rounded-full border-2 border-white/70 px-6 text-lg font-bold">Menu</Link>
          <Link to="/about" className="inline-flex min-h-12 items-center rounded-full border-2 border-white/70 px-6 text-lg font-bold">Hours & directions</Link>
        </div>
      </div>
    </section>
  )
}
