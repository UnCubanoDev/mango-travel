import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { ALLIANCE } from '@/data/content'

function AllianceColumn({
  title,
  items,
  side,
}: {
  title: string
  items: string[]
  side: 'left' | 'right'
}) {
  return (
    <motion.div
      className={cn(
        'flex flex-col gap-2 md:gap-4',
        side === 'left' ? 'items-start' : 'items-end'
      )}
      initial={{ opacity: 0, x: side === 'left' ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className={cn(
        'font-display font-bold text-near-black mb-1',
        'text-lg md:text-3xl lg:text-4xl',
        side === 'left' ? 'text-left' : 'text-right'
      )}>
        {title}
      </h3>
      {items.map((item, i) => (
        <motion.div
          key={item}
          className={cn(
            'glass rounded-lg md:rounded-xl px-3 py-1.5 md:px-5 md:py-3',
            'shadow-sm hover:shadow-md transition-shadow duration-300'
          )}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
        >
          <span className="text-[11px] md:text-base lg:text-lg font-medium text-near-black/80 whitespace-nowrap">
            {item}
          </span>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Alliance() {
  return (
    <section id="alliance" className="min-h-screen bg-white flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-near-black leading-[1.05]">
            Nuestra <span className="text-gradient">Alianza</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-12 gap-2 md:gap-6 lg:gap-12 items-start">
          <div className="col-span-5">
            <AllianceColumn
              title={ALLIANCE.left.name}
              items={ALLIANCE.left.items}
              side="left"
            />
          </div>

          <div className="col-span-2 flex justify-center pt-4 md:pt-6">
            <motion.div
              className="text-center max-w-[120px] md:max-w-[200px]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-8 h-8 md:w-14 md:h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-2 md:mb-5 shadow-xl shadow-primary/20">
                <span className="text-white font-display font-bold text-sm md:text-2xl">+</span>
              </div>
              <p className="text-[10px] md:text-sm text-near-black/50 font-light leading-relaxed italic">
                &ldquo;{ALLIANCE.center}&rdquo;
              </p>
            </motion.div>
          </div>

          <div className="col-span-5">
            <AllianceColumn
              title={ALLIANCE.right.name}
              items={ALLIANCE.right.items}
              side="right"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
