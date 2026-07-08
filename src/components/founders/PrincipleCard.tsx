import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { PrincipleCardProps } from '@/types'

export default function PrincipleCard({ title, description, index }: PrincipleCardProps) {
  return (
    <motion.div
      className={cn(
        'glass-card rounded-2xl p-6 md:p-8 lg:p-10',
        'flex flex-col gap-2 md:gap-3'
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-1">
        <span className="text-primary text-xs font-bold">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 className="text-lg md:text-xl lg:text-2xl font-display font-bold text-near-black">
        {title}
      </h3>
      <p className="text-sm md:text-base text-near-black/50 font-light leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}
