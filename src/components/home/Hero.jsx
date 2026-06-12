import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Star as StarIcon, Sparkles, Truck, Wallet, RotateCcw } from 'lucide-react'
import ClothingIllustration from '../illustrations/ClothingIllustration'
import { Star } from '../illustrations/Decorative'
import AuroraBackground from '../AuroraBackground'
import TiltCard from '../TiltCard'
import MagneticButton from '../MagneticButton'

const stats = [
  { value: '10K+', label: 'Happy Kids' },
  { value: '4.8/5', label: 'Avg. Rating' },
  { value: '50+', label: 'Drops Monthly' },
]

const floaters = [
  { type: 'sneakers', color: '#FF4D6D', cls: '-left-4 top-6', delay: 0, dur: 4 },
  { type: 'cap', color: '#FFC845', cls: '-right-2 top-1/3', delay: 0.4, dur: 4.5 },
  { type: 'dress', color: '#1FCBA3', cls: 'bottom-2 left-6', delay: 0.8, dur: 3.8 },
]

const trust = [
  { icon: Truck, label: 'Free Delivery Over Rs 3,500' },
  { icon: Wallet, label: 'Cash on Delivery' },
  { icon: RotateCcw, label: '7-Day Easy Returns' },
  { icon: StarIcon, label: '10,000+ Happy Customers' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <AuroraBackground />

      <div className="container-px relative mx-auto grid items-center gap-12 pb-16 pt-12 lg:grid-cols-2 lg:pb-24 lg:pt-20">
        <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
          <motion.span variants={fadeUp} className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-coral-600 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-sunny-500" /> Pakistan&apos;s Trendiest Kidswear
          </motion.span>

          <motion.h1 variants={fadeUp} className="mt-6 font-display text-5xl font-extrabold leading-[1.05] text-ink-900 sm:text-6xl lg:text-7xl">
            Dress Confident.
            <br />
            <span className="text-gradient-animated">Play Bold.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-md text-base leading-relaxed text-ink-500 sm:text-lg">
            Bold prints, comfy fits and trend-led styles for boys &amp; girls — designed for play, ready for
            anything. Cash on delivery, nationwide.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link to="/shop/new-arrivals" className="btn-primary group">
                Shop New Arrivals
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <Link to="/shop/sale" className="btn-secondary">
              View Sale
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-3">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-5 py-3 shadow-sm">
                <p className="font-display text-2xl font-extrabold text-gradient sm:text-3xl">{s.value}</p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-ink-400">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="group perspective relative mx-auto h-[340px] w-[340px] sm:h-[460px] sm:w-[460px]">
          <TiltCard max={12} className="h-full w-full">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-6 rounded-[3.5rem] bg-gradient-to-br from-coral-200 via-sunny-100 to-indigo-200 shadow-premium"
              style={{ transform: 'translateZ(0px)' }}
            />
            <div className="absolute inset-6 rounded-[3.5rem] noise-overlay overflow-hidden" />

            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-12 flex items-center justify-center"
              style={{ transform: 'translateZ(60px)' }}
            >
              <ClothingIllustration type="hoodie" color="#5B5FEF" className="h-64 w-64 drop-shadow-2xl sm:h-80 sm:w-80" />
            </motion.div>

            {floaters.map((f) => (
              <motion.div
                key={f.type}
                className={`absolute ${f.cls} h-20 w-20 rounded-2xl glass p-3 shadow-premium sm:h-24 sm:w-24`}
                style={{ transform: 'translateZ(90px)' }}
                animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
                transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
              >
                <ClothingIllustration type={f.type} color={f.color} className="h-full w-full" />
              </motion.div>
            ))}

            <Star className="absolute bottom-10 right-6 h-8 w-8 animate-spinSlow" />
            <Star className="absolute -top-2 left-1/2 h-6 w-6 animate-wiggle" color="#FF4D6D" />
          </TiltCard>
        </div>
      </div>

      {/* Trust strip */}
      <div className="glass border-y border-white/40">
        <div className="container-px mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4 text-center text-xs font-bold uppercase tracking-wider text-ink-500 sm:text-sm">
          {trust.map((t) => (
            <span key={t.label} className="inline-flex items-center gap-2">
              <t.icon className="h-4 w-4 text-coral-500" /> {t.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
