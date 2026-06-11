import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo({ className = '', light = false }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 -rotate-6 items-center justify-center rounded-2xl bg-gradient-to-br from-coral-500 to-indigo-500 font-display text-base font-extrabold text-white shadow-soft transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
        FW
        <Sparkles className="absolute -right-1.5 -top-1.5 h-4 w-4 text-sunny-400 drop-shadow" strokeWidth={2.5} />
      </span>
      <span className={`font-display text-xl font-extrabold leading-none tracking-tight ${light ? 'text-white' : 'text-ink-900'}`}>
        Trend<span className="text-coral-500">.</span>
      </span>
    </Link>
  )
}
