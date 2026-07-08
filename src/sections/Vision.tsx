import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { VISION_TEXT, CUBA_STREET } from '@/data/content'

export default function Vision() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.7, 0.9], [0, 0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.9], [80, 40, 0, -40])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center bg-white"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${CUBA_STREET})` }} />
      </div>
      <motion.div
        className="max-w-6xl mx-auto px-6 text-center"
        style={{ opacity, y }}
      >
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-near-black leading-[1.15]">
          {VISION_TEXT.split('\n').map((line, i) => (
            <span key={i}>
              {i === 0 && (
                <span className="text-near-black/40 font-light">{line}</span>
              )}
              {i === 1 && <span className="text-near-black">{line}</span>}
              {i === 2 && (
                <span className="text-near-black/60">{line}</span>
              )}
              {i === 3 && (
                <span className="text-gradient text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl block mt-4 md:mt-6">
                  {line}
                </span>
              )}
              {i < VISION_TEXT.split('\n').length - 1 && <br />}
            </span>
          ))}
        </h2>
      </motion.div>
    </section>
  )
}
