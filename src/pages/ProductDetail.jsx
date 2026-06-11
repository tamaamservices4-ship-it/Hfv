import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Minus, Plus, ShoppingBag, Truck, RotateCcw, ShieldCheck, Check } from 'lucide-react'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import ProductCard from '../components/ProductCard'
import Rating from '../components/Rating'
import RevealOnScroll from '../components/RevealOnScroll'
import SectionHeading from '../components/SectionHeading'
import { getProductById, getRelatedProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/format'

const tabs = [
  { id: 'description', label: 'Description' },
  { id: 'details', label: 'Fabric & Care' },
  { id: 'shipping', label: 'Shipping & Returns' },
]

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0])
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [sizeError, setSizeError] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0])
      setSelectedSize(null)
      setQuantity(1)
      setActiveTab('description')
    }
    window.scrollTo({ top: 0 })
  }, [id])

  if (!product) {
    return (
      <div className="container-px mx-auto flex flex-col items-center justify-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-ink-900">Product not found</h1>
        <p className="text-ink-400">This item may have sold out or moved.</p>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    )
  }

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null
  const wishlisted = isWishlisted(product.id)
  const related = getRelatedProducts(product, 4)

  const handleAddToCart = (goToCheckout = false) => {
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    setSizeError(false)
    addToCart(product, {
      size: selectedSize,
      color: selectedColor.value,
      colorName: selectedColor.name,
      quantity,
    })
    if (goToCheckout) {
      navigate('/checkout')
    } else {
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 2000)
    }
  }

  return (
    <div className="container-px mx-auto py-10 sm:py-14">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-300">
        <Link to="/" className="hover:text-coral-500">Home</Link>
        <span>/</span>
        <Link to={`/shop/${product.category}`} className="capitalize hover:text-coral-500">{product.category}</Link>
        <span>/</span>
        <span className="normal-case text-ink-600">{product.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div>
          <motion.div
            key={selectedColor?.value}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative aspect-square overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
            style={{ backgroundColor: `${selectedColor?.value}1A` }}
          >
            <div className="absolute left-4 top-4 flex flex-col gap-2 sm:left-6 sm:top-6">
              {product.isNew && <span className="chip bg-mint-400 text-white shadow-sm">New Arrival</span>}
              {product.isSale && discount && <span className="chip bg-coral-500 text-white shadow-sm">Save {discount}%</span>}
            </div>
            <ClothingIllustration type={product.type} color={selectedColor?.value} className="h-full w-full p-12 sm:p-16" />
          </motion.div>

          <div className="mt-4 flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color.value}
                onClick={() => setSelectedColor(color)}
                className={`flex h-20 w-20 items-center justify-center rounded-2xl border-2 p-3 transition sm:h-24 sm:w-24 ${
                  selectedColor?.value === color.value ? 'border-coral-500' : 'border-transparent bg-white'
                }`}
                style={{ backgroundColor: `${color.value}14` }}
                aria-label={`View ${color.name} colour`}
              >
                <ClothingIllustration type={product.type} color={color.value} className="h-full w-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-300">{product.gender} · {product.category}</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">{product.name}</h1>
          <div className="mt-3">
            <Rating value={product.rating} count={product.reviews} size="md" />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-display text-3xl font-extrabold text-ink-900">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-lg font-medium text-ink-300 line-through">{formatPrice(product.oldPrice)}</span>
                <span className="chip bg-coral-100 text-coral-600">Save {discount}%</span>
              </>
            )}
          </div>
          <p className="mt-5 max-w-md leading-relaxed text-ink-400">{product.description}</p>

          {/* Color */}
          <div className="mt-7">
            <p className="mb-2.5 text-sm font-bold text-ink-900">
              Colour: <span className="font-normal text-ink-400">{selectedColor?.name}</span>
            </p>
            <div className="flex gap-2.5">
              {product.colors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColor(color)}
                  aria-label={color.name}
                  className={`relative h-9 w-9 rounded-full ring-2 ring-offset-2 transition ${
                    selectedColor?.value === color.value ? 'ring-coral-500' : 'ring-transparent'
                  }`}
                  style={{ backgroundColor: color.value }}
                >
                  {selectedColor?.value === color.value && (
                    <Check className={`absolute inset-0 m-auto h-4 w-4 ${color.value === '#FFFFFF' ? 'text-ink-900' : 'text-white'}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-sm font-bold text-ink-900">
                Size: <span className="font-normal text-ink-400">{selectedSize || 'Select a size'}</span>
              </p>
              <Link to="/contact" className="text-xs font-bold text-coral-500 hover:underline">Size Guide</Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size)
                    setSizeError(false)
                  }}
                  className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition ${
                    selectedSize === size
                      ? 'border-ink-900 bg-ink-900 text-white'
                      : 'border-ink-100 bg-white text-ink-600 hover:border-ink-900'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {sizeError && <p className="mt-2 text-xs font-semibold text-coral-500">Please select a size to continue.</p>}
          </div>

          {/* Quantity + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-4 rounded-full border-2 border-ink-100 px-4 py-2.5">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-5 text-center font-display font-bold">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button onClick={() => handleAddToCart(false)} className="btn-primary flex-1 sm:flex-none">
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span key="added" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Added!
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" /> Add to Cart
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 transition ${
                wishlisted ? 'border-coral-500 bg-coral-50 text-coral-500' : 'border-ink-100 text-ink-500 hover:border-coral-500 hover:text-coral-500'
              }`}
            >
              <Heart className={wishlisted ? 'h-5 w-5 fill-coral-500' : 'h-5 w-5'} />
            </button>
          </div>
          <button onClick={() => handleAddToCart(true)} className="btn-secondary mt-3 w-full sm:w-auto">
            Buy Now (Cash on Delivery)
          </button>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 sm:grid-cols-3">
            <TrustItem icon={Truck} label="5-7 day delivery" />
            <TrustItem icon={RotateCcw} label="7-day easy returns" />
            <TrustItem icon={ShieldCheck} label="Quality checked" />
          </div>

          {/* Tabs */}
          <div className="mt-8">
            <div className="flex flex-wrap gap-2 border-b border-ink-900/10">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 py-3 text-sm font-bold transition ${
                    activeTab === tab.id ? 'text-coral-500' : 'text-ink-400 hover:text-ink-700'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.span layoutId="tab-underline" className="absolute inset-x-0 -bottom-px h-0.5 bg-coral-500" />
                  )}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="py-5 text-sm leading-relaxed text-ink-500"
              >
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'details' && (
                  <ul className="list-inside list-disc space-y-2">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                {activeTab === 'shipping' && (
                  <ul className="list-inside list-disc space-y-2">
                    <li>Standard delivery in 5-7 business days across Pakistan.</li>
                    <li>Cash on Delivery available on all orders.</li>
                    <li>7-day return window — items must be unworn with tags attached.</li>
                    <li>Free delivery on orders over Rs 3,500.</li>
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading align="left" eyebrow="You Might Also Like" title="Complete the Look" />
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function TrustItem({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-coral-500">
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-sm font-semibold text-ink-700">{label}</span>
    </div>
  )
}
