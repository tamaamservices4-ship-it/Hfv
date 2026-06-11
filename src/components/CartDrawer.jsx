import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import ClothingIllustration from './illustrations/ClothingIllustration'
import { formatPrice } from '../utils/format'

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, subtotal } = useCart()
  const itemCount = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink-900/40 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink-900/10 p-5">
              <h2 className="font-display text-xl font-extrabold text-ink-900">Your Bag ({itemCount})</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition hover:bg-ink-900 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
                  <ShoppingBag className="h-9 w-9 text-ink-200" />
                </span>
                <p className="font-display text-lg font-bold text-ink-900">Your bag is empty</p>
                <p className="text-sm text-ink-400">Time to find your next favourite fit.</p>
                <Link to="/shop" onClick={() => setIsCartOpen(false)} className="btn-primary mt-2">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5">
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <CartLineItem key={item.key} item={item} />
                    ))}
                  </ul>
                </div>
                <div className="space-y-4 border-t border-ink-900/10 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-ink-900">Subtotal</span>
                    <span className="font-display text-xl font-extrabold text-ink-900">{formatPrice(subtotal)}</span>
                  </div>
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="btn-primary w-full"
                  >
                    Checkout <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="block text-center text-sm font-bold text-ink-500 transition hover:text-coral-500"
                  >
                    View full cart
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function CartLineItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm"
    >
      <div className="h-20 w-20 shrink-0 rounded-xl p-2" style={{ backgroundColor: `${item.image.color}1A` }}>
        <ClothingIllustration type={item.image.type} color={item.image.color} className="h-full w-full" />
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-sm font-bold leading-tight text-ink-900">{item.name}</h3>
          <button
            onClick={() => removeFromCart(item.key)}
            aria-label="Remove item"
            className="text-ink-300 transition hover:text-coral-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-ink-400">
          Size {item.size}
          {item.colorName && ` · ${item.colorName}`}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-3 rounded-full bg-cream px-2.5 py-1">
            <button
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="text-ink-500 transition hover:text-coral-500"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-4 text-center text-sm font-bold text-ink-900">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              aria-label="Increase quantity"
              className="text-ink-500 transition hover:text-coral-500"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="font-display text-sm font-extrabold text-ink-900">{formatPrice(item.price * item.quantity)}</span>
        </div>
      </div>
    </motion.li>
  )
}
