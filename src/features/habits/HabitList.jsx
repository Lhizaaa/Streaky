import { motion, AnimatePresence } from 'framer-motion'
import HabitItem from './HabitItem'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 26 },
  },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.18 } },
}

export default function HabitList({ habits, onEdit }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {habits.map((habit) => (
          <motion.div key={habit.id} variants={item} layout exit="exit">
            <HabitItem habit={habit} onEdit={onEdit} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
