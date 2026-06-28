import confetti from 'canvas-confetti'

const REDUCED = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Burst confetti from a specific point on the screen (normalised 0..1 origin).
 * Respects prefers-reduced-motion.
 */
export function burstConfetti(originX = 0.5, originY = 0.5, color = '#FF8A3D') {
  if (REDUCED()) return

  const colors = [color, '#FF6B6B', '#845EF7', '#51CF66', '#FFD43B']

  confetti({
    particleCount: 70,
    spread: 70,
    startVelocity: 38,
    gravity: 0.9,
    scalar: 0.9,
    ticks: 160,
    origin: { x: originX, y: originY },
    colors,
    disableForReducedMotion: true,
  })
  confetti({
    particleCount: 30,
    spread: 110,
    startVelocity: 26,
    decay: 0.92,
    scalar: 0.7,
    origin: { x: originX, y: originY },
    colors,
    disableForReducedMotion: true,
  })
}

/** Convenience: burst from a DOM element's center. */
export function burstFromElement(el, color) {
  if (!el) return burstConfetti(0.5, 0.4, color)
  const rect = el.getBoundingClientRect()
  const x = (rect.left + rect.width / 2) / window.innerWidth
  const y = (rect.top + rect.height / 2) / window.innerHeight
  burstConfetti(x, y, color)
}
