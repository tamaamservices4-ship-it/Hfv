import { Link, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Package, Home, Phone } from 'lucide-react'
import { formatPrice } from '../utils/format'

export default function OrderSuccess() {
  const { state } = useLocation()
  if (!state?.orderNumber) return <Navigate to="/" replace />

  return (
    <div className="container-px mx-auto flex flex-col items-center justify-center gap-6 py-20 text-center sm:py-28">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="flex h-24 w-24 items-center justify-center rounded-full bg-mint-400 text-white"
      >
        <Check className="h-12 w-12" strokeWidth={3} />
      </motion.div>
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">Order Placed Successfully!</h1>
        <p className="mt-2 max-w-md text-ink-400">
          Thanks {state.name?.split(' ')[0] || 'there'}! Your order is confirmed and our team will call to confirm
          delivery details soon.
        </p>
      </div>
      <div className="grid w-full max-w-md grid-cols-2 gap-x-4 gap-y-5 rounded-3xl bg-white p-6 text-left">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-300">Order Number</p>
          <p className="font-display text-lg font-extrabold text-ink-900">{state.orderNumber}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-300">Total</p>
          <p className="font-display text-lg font-extrabold text-ink-900">{formatPrice(state.total)}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-300">Items</p>
          <p className="font-display text-lg font-extrabold text-ink-900">{state.itemCount}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-300">Delivery To</p>
          <p className="font-display text-lg font-extrabold text-ink-900">{state.city}</p>
        </div>
        <div className="col-span-2 flex items-center gap-2 rounded-2xl bg-cream p-3 text-sm text-ink-500">
          <Package className="h-4 w-4 text-coral-500" /> Estimated delivery: 5-7 business days
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link to="/" className="btn-primary">
          <Home className="h-4 w-4" /> Back to Home
        </Link>
        <Link to="/shop" className="btn-secondary">Continue Shopping</Link>
      </div>
      <a href="tel:+923001234567" className="flex items-center gap-2 text-sm font-bold text-ink-500 transition hover:text-coral-500">
        <Phone className="h-4 w-4" /> Need help? Call 0300 1234567
      </a>
    </div>
  )
}
