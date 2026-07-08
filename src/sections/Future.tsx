import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FUTURE_QUOTE } from '@/data/content'

export default function Future() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.7, 0.85], [0, 0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.45, 0.8], [0.85, 0.95, 1, 0.95])

  return (
    <section
      ref={ref}
      className="relative h-screen flex items-center justify-center bg-white"
    >
      <motion.div
        className="max-w-7xl mx-auto px-6 text-center"
        style={{ opacity, scale }}
      >
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-display font-light text-near-black/30 mb-6 md:mb-10">
          El futuro
        </p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-near-black leading-[1.15]">
          {FUTURE_QUOTE}
        </h2>
      </motion.div>
    </section>
  )
}
