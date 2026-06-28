import { motion } from 'framer-motion'
import { useT } from '../hooks/useT'

/**
 * Big tappable completion button. Spring scale on press, animated checkmark
 * draw when completed. Caller handles confetti via onToggle.
 */
export default function CheckButton({ done, color = '#FF8A3D', onToggle, size = 56 }) {
  const { t } = useT()
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={done}
      aria-label={done ? t('check.markUndone') : t('check.markDone')}
      whileTap={{ scale: 0.82 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 500, damping: 18 }}
      className="relative grid place-items-center rounded-full shrink-0"
      style={{
        width: size,
        height: size,
        background: done ? color : 'transparent',
        border: done ? 'none' : `2.5px solid ${color}`,
        boxShadow: done ? `0 8px 22px -6px ${color}88` : 'none',
      }}
    >
      <motion.svg
        width={size * 0.5}
        height={size * 0.5}
        viewBox="0 0 24 24"
        fill="none"
        initial={false}
      >
        <motion.path
          d="M4 12.5l5 5 11-11"
          stroke={done ? '#fff' : color}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: done ? 1 : 0, opacity: done ? 1 : 0.35 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        />
      </motion.svg>
    </motion.button>
  )
}
