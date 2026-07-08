import { motion } from 'framer-motion'
import { DANA_CONTENT, DANA_IMAGE } from '@/data/content'

export default function Dana() {
  return (
    <section id="dana" className="min-h-screen bg-white overflow-hidden">
      <div className="grid md:grid-cols-2 min-h-screen">
        <div className="relative h-[45vh] md:h-screen overflow-hidden order-1">
          <div
            className="absolute inset-0 bg-cover bg-center md:bg-right scale-110"
            style={{
              backgroundImage: `url(${DANA_IMAGE})`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-white" />
        </div>

        <div className="flex flex-col justify-center px-6 md:px-14 lg:px-20 xl:px-28 py-16 md:py-0 order-2">
          <motion.span
            className="text-xs md:text-sm font-medium tracking-[0.25em] uppercase text-primary mb-4 md:mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            ¿Por qué Dana?
          </motion.span>

          <motion.h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-near-black leading-[0.9] mb-6 md:mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {DANA_CONTENT.name}
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-primary font-medium mb-6 md:mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {DANA_CONTENT.subtitle}
          </motion.p>

          <div className="space-y-3 md:space-y-4 max-w-md">
            {DANA_CONTENT.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className="text-sm md:text-base lg:text-lg text-near-black/60 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.2 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
