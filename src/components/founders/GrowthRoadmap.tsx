import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { GrowthRoadmapProps } from '@/types'
import { ChevronRight } from 'lucide-react'

export default function GrowthRoadmap({ phases }: GrowthRoadmapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const handleScroll = () => {
      const rect = el.getBoundingClientRect()
      const total = rect.height + rect.top - window.innerHeight
      const current = -rect.top
      const progress = Math.min(Math.max(current / total, 0), 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={containerRef} className="relative py-12 md:py-20">
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-near-black/5 -translate-x-1/2" />
      <div
        className="hidden md:block absolute left-1/2 top-0 w-px bg-primary/40 -translate-x-1/2 transition-all duration-150"
        style={{ height: `${scrollProgress * 100}%` }}
      />

      <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-4 lg:gap-8 relative">
        {phases.map((phase, i) => (
          <motion.div
            key={phase.title}
            className={cn(
              'flex-1 flex flex-col items-center text-center',
              'relative'
            )}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className={cn(
                'w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4',
                'border-2 border-near-black/10 bg-white',
                'z-10'
              )}
            >
              <span className="text-xs md:text-sm font-bold text-near-black/60">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-near-black/30 mb-1">
              {phase.title}
            </span>
            <span className="text-sm md:text-base lg:text-lg font-display font-semibold text-near-black">
              {phase.subtitle}
            </span>
            {i < phases.length - 1 && (
              <ChevronRight className="hidden md:block w-4 h-4 text-near-black/20 mt-2 absolute -right-[calc(1rem+2px)] top-5" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
