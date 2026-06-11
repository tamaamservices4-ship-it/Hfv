import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Wallet, Building2, ShoppingBag, ArrowRight, ArrowLeft, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import RevealOnScroll from '../components/RevealOnScroll'
import { formatPrice } from '../utils/format'
import { getShippingCost } from '../utils/shipping'

const cities = [
  'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan',
  'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad', 'Other',
]

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const shipping = getShippingCost(subtotal)
  const total = subtotal + shipping

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: cities[0],
    postalCode: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return (
      <div className="container-px mx-auto flex flex-col items-center justify-center gap-4 py-24 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white">
          <ShoppingBag className="h-10 w-10 text-ink-200" />
        </span>
        <h1 className="font-display text-3xl font-extrabold text-ink-900">Nothing to checkout yet</h1>
        <p className="max-w-sm text-ink-400">Your bag is empty. Add a few favourites before checking out.</p>
        <Link to="/shop" className="btn-primary">Browse Collection</Link>
      </div>
    )
  }

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Required'
    if (!/^(\+92|0)?3\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) newErrors.phone = 'Enter a valid Pakistani mobile number'
    if (!form.address.trim()) newErrors.address = 'Required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    setTimeout(() => {
      const orderNumber = `FW${Math.floor(100000 + Math.random() * 900000)}`
      const orderData = {
        orderNumber,
        total,
        name: form.fullName,
        city: form.city,
        itemCount: items.reduce((s, i) => s + i.quantity, 0),
      }
      clearCart()
      navigate('/order-success', { state: orderData })
    }, 900)
  }

  return (
    <div className="container-px mx-auto py-10 sm:py-14">
      <RevealOnScroll>
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-bold text-ink-500 transition hover:text-coral-500">
          <ArrowLeft className="h-4 w-4" /> Back to Bag
        </Link>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">Checkout</h1>
      </RevealOnScroll>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-6">
            <h2 className="font-display text-lg font-extrabold text-ink-900">Shipping Details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" error={errors.fullName} className="sm:col-span-2">
                <input
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="e.g. Ayesha Rana"
                  className={inputClass(errors.fullName)}
                />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="03XX XXXXXXX"
                  className={inputClass(errors.phone)}
                />
              </Field>
              <Field label="Email (optional)">
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  className={inputClass()}
                />
              </Field>
              <Field label="Delivery Address" error={errors.address} className="sm:col-span-2">
                <input
                  value={form.address}
                  onChange={handleChange('address')}
                  placeholder="House #, Street, Area"
                  className={inputClass(errors.address)}
                />
              </Field>
              <Field label="City">
                <select value={form.city} onChange={handleChange('city')} className={inputClass()}>
                  {cities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Postal Code (optional)">
                <input
                  value={form.postalCode}
                  onChange={handleChange('postalCode')}
                  placeholder="54000"
                  className={inputClass()}
                />
              </Field>
              <Field label="Order Notes (optional)" className="sm:col-span-2">
                <textarea
                  value={form.notes}
                  onChange={handleChange('notes')}
                  placeholder="Delivery instructions, gift notes, etc."
                  rows={3}
                  className={inputClass()}
                />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6">
            <h2 className="font-display text-lg font-extrabold text-ink-900">Payment Method</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border-2 border-coral-500 bg-coral-50 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-coral-500">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-ink-900">Cash on Delivery</p>
                    <p className="text-xs text-ink-400">Pay with cash when your order arrives</p>
                  </div>
                </div>
                <span className="h-5 w-5 rounded-full border-2 border-coral-500 bg-coral-500 ring-4 ring-coral-100" />
              </div>
              <div className="flex items-center justify-between rounded-2xl border-2 border-ink-100 p-4 opacity-50">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-ink-400">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-ink-900">Bank Transfer</p>
                    <p className="text-xs text-ink-400">Coming soon</p>
                  </div>
                </div>
                <span className="h-5 w-5 rounded-full border-2 border-ink-200" />
              </div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="h-fit space-y-4 rounded-3xl bg-white p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-lg font-extrabold text-ink-900">Order Summary</h2>
          <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3">
                <div className="relative h-14 w-14 shrink-0 rounded-xl p-2" style={{ backgroundColor: `${item.image.color}1A` }}>
                  <ClothingIllustration type={item.image.type} color={item.image.color} className="h-full w-full" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink-900 text-[10px] font-bold text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-bold leading-tight text-ink-900">{item.name}</p>
                  <p className="text-xs text-ink-400">{item.size}{item.colorName && ` · ${item.colorName}`}</p>
                </div>
                <span className="text-sm font-bold text-ink-900">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2.5 border-t border-ink-900/10 pt-4 text-sm">
            <div className="flex justify-between text-ink-500">
              <span>Subtotal</span>
              <span className="font-semibold text-ink-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-500">
              <span>Shipping</span>
              <span className="font-semibold text-ink-900">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
          </div>
          <div className="flex justify-between border-t border-ink-900/10 pt-4 font-display text-lg font-extrabold text-ink-900">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-70">
            {submitting ? 'Placing Order...' : 'Place Order'} <ArrowRight className="h-4 w-4" />
          </motion.button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-ink-300">
            <Lock className="h-3 w-3" /> Secure checkout · Cash on Delivery
          </p>
        </div>
      </form>
    </div>
  )
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold text-ink-900">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-coral-500">{error}</span>}
    </label>
  )
}

function inputClass(error) {
  return `w-full rounded-xl border-2 bg-cream px-4 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-coral-500 ${
    error ? 'border-coral-300' : 'border-transparent'
  }`
}
