import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { GlassCardProps } from '@/types'

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'glass rounded-2xl p-6 md:p-8 shadow-xl shadow-black/[0.02]',
        'hover:shadow-2xl hover:shadow-black/[0.04]',
        'transition-shadow duration-500',
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
