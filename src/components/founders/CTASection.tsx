import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { CTASectionProps } from '@/types'
import Button from '@/components/Button'

export default function CTASection({ headline, buttons }: CTASectionProps) {
  return (
    <section className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-near-black leading-[1.1] mb-10 md:mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {headline}
        </motion.h2>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {buttons.map((btn) => (
            <Button
              key={btn.label}
              variant={btn.variant || 'primary'}
              size="lg"
              onClick={btn.onClick}
              disabled={btn.disabled}
              className={cn(
                'text-base md:text-lg px-10 md:px-14 py-4 md:py-5 rounded-full',
                btn.disabled && 'opacity-40 cursor-not-allowed pointer-events-none'
              )}
            >
              {btn.label}
            </Button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
