import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { getProductById } from '../data/products'
import ProductCard from '../components/ProductCard'
import RevealOnScroll from '../components/RevealOnScroll'

export default function Wishlist() {
  const { ids } = useWishlist()
  const products = ids.map((id) => getProductById(id)).filter(Boolean)

  if (products.length === 0) {
    return (
      <div className="container-px mx-auto flex flex-col items-center justify-center gap-4 py-24 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white">
          <Heart className="h-10 w-10 text-ink-200" />
        </span>
        <h1 className="font-display text-3xl font-extrabold text-ink-900">Your wishlist is empty</h1>
        <p className="max-w-sm text-ink-400">
          Tap the heart on anything you love and it&apos;ll be saved here for next time.
        </p>
        <Link to="/shop" className="btn-primary">
          Start Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="container-px mx-auto py-10 sm:py-14">
      <RevealOnScroll>
        <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">Your Wishlist</h1>
        <p className="mt-2 text-ink-400">
          {products.length} item{products.length === 1 ? '' : 's'} saved for later
        </p>
      </RevealOnScroll>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  )
}
