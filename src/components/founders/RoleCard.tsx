import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { RoleCardProps } from '@/types'

export default function RoleCard({ title, responsibilities, note }: RoleCardProps) {
  return (
    <motion.div
      className="glass-card rounded-3xl p-8 md:p-12 max-w-xl mx-auto"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-near-black mb-8 md:mb-10">
        {title}
      </h3>

      <ul className="space-y-3 md:space-y-4">
        {responsibilities.map((item, i) => (
          <motion.li
            key={item}
            className={cn(
              'flex items-center gap-3 md:gap-4 text-sm md:text-base lg:text-lg text-near-black/70 font-light',
              'border-b border-near-black/[0.04] pb-3 md:pb-4 last:border-b-0 last:pb-0'
            )}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
            {item}
          </motion.li>
        ))}
      </ul>

      {note && (
        <motion.p
          className="mt-8 md:mt-10 text-sm md:text-base text-near-black/40 font-light italic leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {note}
        </motion.p>
      )}
    </motion.div>
  )
}
