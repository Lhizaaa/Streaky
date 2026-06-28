import { motion } from 'framer-motion'

export default function EmptyState({ emoji = '🌱', title, subtitle, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-black/10 px-6 py-14 text-center dark:border-white/10"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="text-5xl"
      >
        {emoji}
      </motion.div>
      <h3 className="text-lg font-bold">{title}</h3>
      {subtitle && <p className="max-w-xs text-sm text-ink/60 dark:text-white/60">{subtitle}</p>}
      {action}
    </motion.div>
  )
}
