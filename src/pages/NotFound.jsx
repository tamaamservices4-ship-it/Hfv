import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ShoppingBag } from 'lucide-react'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import { Star, Squiggle } from '../components/illustrations/Decorative'
import RevealOnScroll from '../components/RevealOnScroll'

export default function NotFound() {
  return (
    <div className="container-px relative mx-auto flex min-h-[70vh] flex-col items-center justify-center overflow-hidden py-20 text-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-coral-100 opacity-70 blur-3xl" />
        <div className="absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-indigo-100 opacity-60 blur-3xl" />
      </div>

      <RevealOnScroll className="relative mx-auto h-44 w-44 sm:h-56 sm:w-56">
        <motion.div
          animate={{ rotate: [0, -8, 0, 8, 0], y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full"
        >
          <ClothingIllustration type="sneakers" color="#5B5FEF" className="h-full w-full drop-shadow-xl" />
        </motion.div>
        <Star className="absolute -top-4 -right-2 h-8 w-8 animate-spinSlow" />
        <Star className="absolute bottom-0 -left-4 h-6 w-6 animate-wiggle" color="#FF4D6D" />
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <p className="mt-6 font-display text-7xl font-extrabold text-gradient sm:text-8xl">404</p>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-ink-900 sm:text-3xl">
          Looks like this page ran off to play.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-ink-400">
          We couldn&apos;t find the page you were looking for. It might have been moved, sold out, or never existed
          in the first place.
        </p>
        <Squiggle className="mx-auto mt-4 h-8 w-32" color="#1FCBA3" />
      </RevealOnScroll>

      <RevealOnScroll delay={0.2} className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link to="/" className="btn-primary">
          <Home className="h-4 w-4" /> Back to Home
        </Link>
        <Link to="/shop" className="btn-secondary">
          <ShoppingBag className="h-4 w-4" /> Browse Shop
        </Link>
      </RevealOnScroll>
    </div>
  )
}
