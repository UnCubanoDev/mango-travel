import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { DeviceMockupProps } from '@/types'

export default function DeviceMockup({
  children,
  className,
  type = 'phone',
}: DeviceMockupProps) {
  if (type === 'phone') {
    return (
      <motion.div
        className={cn(
          'relative mx-auto w-[260px] md:w-[300px]',
          'aspect-[390/844]',
          'rounded-[1.8rem] border-[2px] md:border-[3px] border-near-black/10 bg-white',
          'shadow-2xl shadow-black/10 overflow-hidden',
          className
        )}
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="h-full w-full">
          {children || (
            <div className="h-full w-full bg-gradient-to-b from-primary/10 to-accent/10 flex items-center justify-center">
              <span className="text-near-black/30 text-sm">Screen</span>
            </div>
          )}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cn(
        'relative mx-auto w-full max-w-[720px] aspect-[16/10]',
        'rounded-xl border border-near-black/10 bg-white',
        'shadow-2xl shadow-black/10 overflow-hidden',
        className
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute top-0 left-0 right-0 h-8 bg-near-black/5 flex items-center px-4 gap-2 z-10">
        <div className="w-3 h-3 rounded-full bg-red-400/60" />
        <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
        <div className="w-3 h-3 rounded-full bg-green-400/60" />
      </div>
      <div className="h-full w-full pt-8">
        {children || (
          <div className="h-full w-full bg-gradient-to-b from-primary/5 to-accent/5 flex items-center justify-center">
            <span className="text-near-black/30 text-sm">Screen</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
