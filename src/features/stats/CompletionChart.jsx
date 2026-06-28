import { motion } from 'framer-motion'

/**
 * Simple animated bar chart of completion counts.
 * @param {{label:string, value:number}[]} data
 */
export default function CompletionChart({ data = [], color = '#845EF7', suffix = '' }) {
  const max = Math.max(1, ...data.map((d) => d.value))

  return (
    <div className="flex h-40 items-end justify-between gap-2">
      {data.map((d, i) => {
        const h = (d.value / max) * 100
        return (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end justify-center">
              <motion.div
                className="w-full max-w-[28px] rounded-full"
                style={{
                  background: `linear-gradient(180deg, ${color} 0%, ${color}99 100%)`,
                }}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(4, h)}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 18, delay: i * 0.04 }}
                title={`${d.value}${suffix}`}
              />
            </div>
            <span className="text-[10px] font-semibold text-ink/50 dark:text-white/50">
              {d.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
