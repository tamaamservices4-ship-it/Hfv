import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import ClothingIllustration from './illustrations/ClothingIllustration'
import TiltCard from './TiltCard'
import Rating from './Rating'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/format'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(product.id)
  const swatch = product.colors[0]
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, { size: product.sizes[0], color: swatch.value, colorName: swatch.name, quantity: 1 })
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4) }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block perspective">
        <TiltCard
          max={9}
          className="relative overflow-hidden rounded-3xl border border-white/60 shadow-sm transition-shadow duration-300 group-hover:shadow-premium"
        >
          <div className="absolute inset-0" style={{ backgroundColor: `${swatch.value}1A` }} />
          <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
            {product.isNew && <span className="chip bg-mint-400 text-white shadow-sm">New</span>}
            {product.isSale && discount && (
              <span className="chip bg-coral-500 text-white shadow-sm">-{discount}%</span>
            )}
          </div>
          <button
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-ink-700 backdrop-blur transition hover:scale-110 hover:bg-white"
          >
            <Heart className={`h-4 w-4 transition-colors ${wishlisted ? 'fill-coral-500 text-coral-500' : ''}`} />
          </button>

          <div
            className="relative aspect-square p-7 transition-transform duration-500 ease-smooth group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-3 sm:p-9"
            style={{ transform: 'translateZ(40px)' }}
          >
            <ClothingIllustration type={product.type} color={swatch.value} className="h-full w-full drop-shadow-md" />
          </div>

          <div className="absolute inset-x-3 bottom-3 z-10 translate-y-14 opacity-0 transition-all duration-300 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-coral-500"
            >
              <ShoppingBag className="h-4 w-4" /> Quick Add
            </button>
          </div>
        </TiltCard>

        <div className="mt-3.5 space-y-1.5 px-0.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-300">
            {product.gender} · {product.category}
          </p>
          <h3 className="truncate font-display text-base font-bold text-ink-900 sm:text-lg">{product.name}</h3>
          <Rating value={product.rating} count={product.reviews} />
          <div className="flex items-center gap-2 pt-0.5">
            <span className="font-display text-lg font-extrabold text-ink-900">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm font-medium text-ink-300 line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
