import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'

/**
 * Streak badge with a flame that "burns brighter" (pulses faster & glows more)
 * as the streak grows.
 */
export default function StreakFlame({ count = 0, unit = 'days', size = 'md' }) {
  const lit = count > 0
  // Intensity 0..1 — saturates around a 30-day streak.
  const intensity = Math.min(1, count / 30)
  const duration = 1.8 - intensity * 0.9 // faster pulse when hotter

  const sizes = {
    sm: { icon: 16, text: 'text-sm', pad: 'px-2.5 py-1' },
    md: { icon: 20, text: 'text-base', pad: 'px-3 py-1.5' },
    lg: { icon: 26, text: 'text-xl', pad: 'px-3.5 py-2' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full font-bold ${s.pad} ${
        lit
          ? 'bg-flame/10 text-flame'
          : 'bg-black/5 text-ink/40 dark:bg-white/10 dark:text-white/40'
      }`}
    >
      <motion.span
        animate={
          lit
            ? { scale: [1, 1.14, 1], opacity: [1, 0.92, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          lit
            ? { duration, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0 }
        }
        style={
          lit
            ? { filter: `drop-shadow(0 0 ${4 + intensity * 8}px rgba(255,138,61,${0.4 + intensity * 0.4}))` }
            : undefined
        }
        className="inline-flex"
      >
        <Flame size={s.icon} fill={lit ? '#FF8A3D' : 'none'} />
      </motion.span>
      <span className={s.text}>
        {count}
        <span className="ml-1 font-semibold opacity-70">{unit}</span>
      </span>
    </div>
  )
}
