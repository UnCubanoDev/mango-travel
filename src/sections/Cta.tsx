import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/Button'
import { CTA_TEXT, CTA_IMAGE } from '@/data/content'

export default function Cta() {
  const navigate = useNavigate()

  return (
    <section
      id="cta"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url(${CTA_IMAGE})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/85 via-white/70 to-white/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/[0.03] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-near-black leading-[1.1] mb-6 md:mb-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {CTA_TEXT}
        </motion.h2>

        <motion.p
          className="text-sm md:text-base lg:text-lg text-near-black/50 max-w-md mx-auto mb-8 md:mb-12 font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Esto no es una oferta de trabajo. Es una invitación a construir algo histórico.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => window.open('https://wa.me/5354173844', '_blank')}
            className="text-base md:text-lg px-10 md:px-14 py-4 md:py-5 rounded-full shadow-xl hover:shadow-2xl"
          >
            Hablemos
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => navigate('/founders')}
            className="text-base md:text-lg px-6 md:px-8 py-4 md:py-5"
          >
            Ver propuesta completa →
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
