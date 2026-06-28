import { motion } from 'framer-motion'

const VARIANTS = {
  primary:
    'bg-sunset text-white shadow-soft-coral hover:shadow-lift',
  solid: 'bg-ink text-white dark:bg-white dark:text-ink',
  soft: 'bg-coral/10 text-coral hover:bg-coral/15 dark:bg-white/10 dark:text-white',
  ghost: 'bg-transparent text-ink/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10',
  danger: 'bg-red-500/10 text-red-500 hover:bg-red-500/15',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.95 }}
      whileHover={{ y: -1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`pill inline-flex items-center justify-center gap-2 select-none disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
