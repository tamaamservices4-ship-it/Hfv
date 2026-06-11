import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const getTimeLeft = (target) => {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function Digit({ value, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-ink-900 shadow-soft sm:h-16 sm:w-16">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-white sm:text-3xl"
          >
            {String(value).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">{label}</span>
    </div>
  )
}

export default function CountdownTimer({ target }) {
  const [time, setTime] = useState(() => getTimeLeft(target))

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return (
    <div className="flex items-center gap-2.5 sm:gap-4">
      <Digit value={time.days} label="Days" />
      <span className="font-display text-2xl font-bold text-ink-200 sm:text-3xl">:</span>
      <Digit value={time.hours} label="Hrs" />
      <span className="font-display text-2xl font-bold text-ink-200 sm:text-3xl">:</span>
      <Digit value={time.minutes} label="Min" />
      <span className="font-display text-2xl font-bold text-ink-200 sm:text-3xl">:</span>
      <Digit value={time.seconds} label="Sec" />
    </div>
  )
}
