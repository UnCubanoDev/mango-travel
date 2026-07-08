import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { SectionTitleProps } from '@/types'

export default function SectionTitle({
  children,
  subtitle,
  className,
  align = 'center',
}: SectionTitleProps) {
  return (
    <motion.div
      className={cn(
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      {subtitle && (
        <span className="text-xs md:text-sm font-medium tracking-[0.3em] uppercase text-near-black/30 mb-4 md:mb-6 block">
          {subtitle}
        </span>
      )}
      <h2 className="section-heading text-near-black">{children}</h2>
    </motion.div>
  )
}
