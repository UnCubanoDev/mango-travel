import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { ButtonProps } from '@/types'

const variants = {
  primary:
    'bg-near-black text-white hover:bg-near-black/90 hover:scale-[1.02] active:scale-[0.98]',
  secondary:
    'bg-white/10 backdrop-blur-md text-near-black border border-near-black/10 hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98]',
  ghost:
    'bg-transparent text-near-black/60 hover:text-near-black hover:bg-near-black/5 active:scale-[0.98]',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-10 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className,
  disabled,
}: ButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50',
        variants[variant],
        sizes[size],
        className
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}
