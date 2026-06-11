import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../ProductCard'
import SectionHeading from '../SectionHeading'
import { products } from '../../data/products'

const tabs = [
  { id: 'new', label: 'New Arrivals', filter: (p) => p.isNew },
  { id: 'bestsellers', label: 'Best Sellers', filter: (p) => p.rating >= 4.6 },
  { id: 'sale', label: 'On Sale', filter: (p) => p.isSale },
]

export default function FeaturedProducts() {
  const [active, setActive] = useState('new')
  const items = products.filter(tabs.find((t) => t.id === active).filter).slice(0, 8)

  return (
    <section className="section-pad bg-white">
      <div className="container-px mx-auto">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Trending Now"
            title="Fresh Fits, Hand-Picked"
            subtitle="Curated drops our littlest trendsetters can't stop wearing."
          />
          <Link to="/shop" className="btn-secondary shrink-0">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                active === t.id ? 'bg-ink-900 text-white' : 'bg-cream text-ink-500 hover:bg-coral-50 hover:text-coral-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4"
        >
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
