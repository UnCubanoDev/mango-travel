import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GROWTH_STEPS, CUBA_CAR } from '@/data/content'

function TimelineItem({
  year,
  title,
  description,
  index,
}: {
  year: string
  title: string
  description: string
  index: number
}) {
  const isLeft = index % 2 === 0

  return (
    <div className="relative flex items-start gap-4 md:gap-8">
      <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'} hidden md:block`}>
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-semibold text-primary tracking-[0.15em] uppercase">
              {year}
            </span>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-near-black mt-1 mb-1.5">
              {title}
            </h3>
            <p className="text-sm text-near-black/50 leading-relaxed max-w-[260px] ml-auto">
              {description}
            </p>
          </motion.div>
        )}
      </div>

      <div className="flex-shrink-0 flex flex-col items-center">
        <motion.div
          className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-primary shadow-md shadow-primary/30 z-10"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
        />
        {index < GROWTH_STEPS.length - 1 && (
          <div className="w-px flex-1 bg-gradient-to-b from-primary/40 to-accent/20 min-h-[80px] md:min-h-[100px]" />
        )}
      </div>

      <div className={`flex-1 ${isLeft ? 'text-left' : 'text-right'} md:hidden`}>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[10px] font-semibold text-primary tracking-[0.15em] uppercase">
            {year}
          </span>
          <h3 className="text-lg font-display font-bold text-near-black mt-0.5 mb-1">
            {title}
          </h3>
          <p className="text-xs text-near-black/50 leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>

      <div className={`flex-1 ${isLeft ? 'text-left' : 'text-right'} hidden md:block`}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-semibold text-primary tracking-[0.15em] uppercase">
              {year}
            </span>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-near-black mt-1 mb-1.5">
              {title}
            </h3>
            <p className="text-sm text-near-black/50 leading-relaxed max-w-[260px]">
              {description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default function Growth() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={sectionRef}
      id="growth"
      className="relative min-h-screen bg-white"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${CUBA_CAR})` }} />
      </div>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-12 md:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-near-black mb-4 md:mb-6 leading-[1.05]">
            El Camino por{' '}
            <span className="text-gradient">Delante</span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-near-black/40 max-w-xl mx-auto font-light">
            De una playa a un hemisferio entero.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {GROWTH_STEPS.map((step, i) => (
            <TimelineItem
              key={step.year}
              year={step.year}
              title={step.title}
              description={step.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
