import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Star as StarIcon } from 'lucide-react'
import ClothingIllustration from '../illustrations/ClothingIllustration'
import { Star } from '../illustrations/Decorative'

const stats = [
  { value: '10K+', label: 'Happy Kids' },
  { value: '4.8/5', label: 'Avg. Rating' },
  { value: '50+', label: 'New Drops Monthly' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-coral-100 opacity-70 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-indigo-100 opacity-60 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sunny-100 opacity-70 blur-3xl" />
      </div>

      <div className="container-px relative mx-auto grid items-center gap-12 pb-16 pt-10 lg:grid-cols-2 lg:pb-24 lg:pt-16">
        <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
          <motion.span variants={fadeUp} className="chip bg-white text-coral-500 shadow-sm">
            <StarIcon className="h-3.5 w-3.5 fill-sunny-400 text-sunny-400" /> Pakistan&apos;s Trendiest Kidswear
          </motion.span>
          <motion.h1 variants={fadeUp} className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl">
            Dress Confident.
            <br /> <span className="text-gradient">Play Bold.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-md text-base text-ink-400 sm:text-lg">
            Bold prints, comfy fits and trend-led styles for boys &amp; girls — designed for play, ready for
            anything. Cash on delivery, nationwide.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/shop/new-arrivals" className="btn-primary">
              Shop New Arrivals <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/shop/sale" className="btn-secondary">
              View Sale
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-extrabold text-ink-900 sm:text-3xl">{s.value}</p>
                <p className="text-xs font-bold uppercase tracking-wide text-ink-400">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative mx-auto h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-coral-200 via-sunny-100 to-indigo-200"
          />
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-12 flex items-center justify-center"
          >
            <ClothingIllustration type="hoodie" color="#5B5FEF" className="h-60 w-60 drop-shadow-xl sm:h-80 sm:w-80" />
          </motion.div>

          <motion.div
            className="absolute -left-4 top-6 h-20 w-20 rounded-2xl bg-white p-3 shadow-soft sm:h-24 sm:w-24"
            animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ClothingIllustration type="sneakers" color="#FF4D6D" className="h-full w-full" />
          </motion.div>
          <motion.div
            className="absolute -right-2 top-1/3 h-20 w-20 rounded-2xl bg-white p-3 shadow-soft sm:h-24 sm:w-24"
            animate={{ y: [0, 14, 0], rotate: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ClothingIllustration type="cap" color="#FFC845" className="h-full w-full" />
          </motion.div>
          <motion.div
            className="absolute bottom-2 left-6 h-20 w-20 rounded-2xl bg-white p-3 shadow-soft sm:h-24 sm:w-24"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ClothingIllustration type="dress" color="#1FCBA3" className="h-full w-full" />
          </motion.div>

          <Star className="absolute bottom-10 right-6 h-8 w-8 animate-spinSlow" />
          <Star className="absolute -top-2 left-1/2 h-6 w-6 animate-wiggle" color="#FF4D6D" />
        </div>
      </div>

      <div className="border-y border-ink-900/5 bg-white/60">
        <div className="container-px mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-4 text-center text-xs font-bold uppercase tracking-wider text-ink-400 sm:text-sm">
          <span>🚚 Free Delivery Over Rs 3,500</span>
          <span>💵 Cash on Delivery</span>
          <span>↩️ 7-Day Returns</span>
          <span>⭐ 10,000+ Happy Customers</span>
        </div>
      </div>
    </section>
  )
}
