import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ChevronDown } from 'lucide-react'
import { FounderHeroProps } from '@/types'

export default function FounderHero({
  backgroundImage,
  headline,
  subheadline,
  caption,
  onContinue,
}: FounderHeroProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0.5,
        duration: 2,
        ease: 'power2.out',
      })
    }
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0a1628]">
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />

      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-near-black/80 via-near-black/60 to-near-black/80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl"
        >
          <motion.span
            className="text-xs md:text-sm font-medium tracking-[0.35em] uppercase text-white/30 mb-6 md:mb-8 block"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            MANGO
          </motion.span>

          <h1 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-bold tracking-tight leading-[1.05] mb-6 md:mb-8">
            {headline}
          </h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            {subheadline}
          </motion.p>
        </motion.div>

        <motion.div
          className="absolute bottom-20 md:bottom-28 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/20">
            {caption}
          </span>
          <button
            onClick={onContinue}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/40 hover:text-white/70 hover:border-white/40 transition-all duration-300"
          >
            <ChevronDown className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
