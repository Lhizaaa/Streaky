import { motion } from 'framer-motion'

export default function Card({ children, className = '', interactive = false, style, ...props }) {
  return (
    <motion.div
      className={`card p-5 ${interactive ? 'cursor-pointer' : ''} ${className}`}
      whileHover={interactive ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}
