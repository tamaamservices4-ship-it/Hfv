import { motion } from 'framer-motion'
import { ShieldCheck, Heart, Truck } from 'lucide-react'
import RevealOnScroll from '../RevealOnScroll'
import SectionHeading from '../SectionHeading'
import AnimatedCounter from '../AnimatedCounter'
import ClothingIllustration from '../illustrations/ClothingIllustration'

const stats = [
  { value: 10000, suffix: '+', label: 'Happy Customers' },
  { value: 250, suffix: '+', label: 'Trendy Styles' },
  { value: 50, suffix: '+', label: 'Cities Delivered' },
  { value: 4.8, suffix: '/5', label: 'Average Rating', decimals: 1 },
]

const values = [
  { icon: Heart, title: 'Comfort First', desc: 'Soft, breathable fabrics built for non-stop play.' },
  { icon: ShieldCheck, title: 'Quality You Can Trust', desc: 'Every piece checked before it ships to your door.' },
  { icon: Truck, title: 'Fast & Easy Delivery', desc: 'Cash on delivery, nationwide, in 5-7 days.' },
]

const tiles = [
  { type: 'tshirt', color: '#FF4D6D' },
  { type: 'sneakers', color: '#5B5FEF' },
  { type: 'dress', color: '#FFC845' },
  { type: 'cap', color: '#1FCBA3' },
]

export default function BrandStory() {
  return (
    <section className="section-pad overflow-hidden bg-white">
      <div className="container-px mx-auto grid items-center gap-12 lg:grid-cols-2">
        <RevealOnScroll className="mx-auto grid w-full max-w-md grid-cols-2 gap-4">
          {tiles.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? -3 : 3 }}
              className="aspect-square rounded-3xl p-8"
              style={{ backgroundColor: `${item.color}14` }}
            >
              <ClothingIllustration type={item.type} color={item.color} className="h-full w-full" />
            </motion.div>
          ))}
        </RevealOnScroll>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Promise"
            title="Comfort First. Confidence Always."
            subtitle="FW Trend designs western wear that keeps up with real kids — climbing, dancing, scootering, and everything in between. Bold styles, soft fabrics, fair prices."
          />
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-extrabold text-ink-900">
                  <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-ink-400">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            {values.map((v) => (
              <div key={v.title} className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-coral-50 text-coral-500">
                  <v.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-bold text-ink-900">{v.title}</p>
                  <p className="text-sm text-ink-400">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
