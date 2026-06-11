import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CountdownTimer from '../CountdownTimer'
import ClothingIllustration from '../illustrations/ClothingIllustration'
import RevealOnScroll from '../RevealOnScroll'

const target = new Date()
target.setDate(target.getDate() + 3)
target.setHours(23, 59, 59, 0)

export default function PromoBanner() {
  return (
    <section className="section-pad">
      <div className="container-px mx-auto">
        <RevealOnScroll className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-500 via-indigo-600 to-coral-500 px-6 py-12 sm:px-12 lg:py-16">
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-10 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div className="text-center text-white lg:text-left">
              <span className="chip bg-white/15 text-sunny-300">Limited Time</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Mega End of Season Sale
              </h2>
              <p className="mx-auto mt-3 max-w-md text-white/80 lg:mx-0">
                Up to 50% off hoodies, jackets, dresses &amp; more. Grab their favourites before sizes run out.
              </p>
              <div className="mt-6 flex justify-center lg:justify-start">
                <CountdownTimer target={target} />
              </div>
              <Link to="/shop/sale" className="btn-light mt-8 inline-flex">
                Shop the Sale
              </Link>
            </div>
            <div className="relative mx-auto hidden h-64 w-64 lg:block">
              <motion.div
                animate={{ rotate: [0, 8, 0, -8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <ClothingIllustration type="jacket" color="#FFC845" className="h-full w-full drop-shadow-2xl" />
              </motion.div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
