import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import RevealOnScroll from '../components/RevealOnScroll'
import { formatPrice } from '../utils/format'
import { getShippingCost, FREE_SHIPPING_THRESHOLD } from '../utils/shipping'

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart()
  const shipping = getShippingCost(subtotal)
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="container-px mx-auto flex flex-col items-center justify-center gap-4 py-24 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white">
          <ShoppingBag className="h-10 w-10 text-ink-200" />
        </span>
        <h1 className="font-display text-3xl font-extrabold text-ink-900">Your bag is empty</h1>
        <p className="max-w-sm text-ink-400">Looks like you haven&apos;t picked anything yet. Let&apos;s find their next favourite outfit.</p>
        <Link to="/shop" className="btn-primary">
          Start Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="container-px mx-auto py-10 sm:py-14">
      <RevealOnScroll>
        <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">Your Bag</h1>
        <p className="mt-2 text-ink-400">{items.reduce((s, i) => s + i.quantity, 0)} item(s) ready for checkout</p>
      </RevealOnScroll>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                layout
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 40 }}
                className="flex flex-col gap-4 rounded-3xl bg-white p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="h-24 w-24 shrink-0 self-center rounded-2xl p-3 sm:self-auto" style={{ backgroundColor: `${item.image.color}1A` }}>
                  <ClothingIllustration type={item.image.type} color={item.image.color} className="h-full w-full" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link to={`/product/${item.productId}`} className="font-display text-lg font-bold text-ink-900 hover:text-coral-500">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-ink-400">
                        Size: {item.size}
                        {item.colorName && ` · Colour: ${item.colorName}`}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.key)}
                      aria-label="Remove item"
                      className="text-ink-300 transition hover:text-coral-500"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-4 rounded-full bg-cream px-3 py-2">
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label="Decrease quantity">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label="Increase quantity">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="font-display text-lg font-extrabold text-ink-900">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-ink-500 transition hover:text-coral-500">
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <RevealOnScroll className="h-fit space-y-4 rounded-3xl bg-white p-6">
          <h2 className="font-display text-xl font-extrabold text-ink-900">Order Summary</h2>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-ink-500">
              <span>Subtotal</span>
              <span className="font-semibold text-ink-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-500">
              <span>Shipping</span>
              <span className="font-semibold text-ink-900">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            {shipping > 0 && (
              <p className="rounded-xl bg-sunny-50 px-3 py-2 text-xs font-semibold text-sunny-700">
                Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free delivery!
              </p>
            )}
          </div>
          <div className="flex justify-between border-t border-ink-900/10 pt-4 font-display text-lg font-extrabold text-ink-900">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link to="/checkout" className="btn-primary w-full">
            Proceed to Checkout <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-center text-xs font-semibold text-ink-300">Cash on Delivery available nationwide</p>
        </RevealOnScroll>
      </div>
    </div>
  )
}
