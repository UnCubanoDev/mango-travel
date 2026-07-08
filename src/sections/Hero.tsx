import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import ScrollIndicator from '@/components/ScrollIndicator'
import { MANGO_TAGLINE, CUBA_BEACH } from '@/data/content'

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0.55,
        duration: 2,
        ease: 'power2.out',
      })
    }
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0d1f3c] to-[#08111f]">
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 opacity-70"
        style={{
          backgroundImage: `url(${CUBA_BEACH})`,
          backgroundBlendMode: 'overlay',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-near-black/70 via-near-black/50 to-near-black/80" />

      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <motion.span
            className="text-xs md:text-sm font-medium tracking-[0.35em] uppercase text-white/40 mb-4 md:mb-6 block"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Presentamos
          </motion.span>

          <h1 className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] xl:text-[12rem] font-display font-bold tracking-tight leading-none mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] bg-clip-text text-transparent drop-shadow-sm">
              MANGO
            </span>
          </h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            {MANGO_TAGLINE}
          </motion.p>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  )
}
