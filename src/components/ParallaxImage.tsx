import { cn } from '@/utils/cn'
import { useParallax } from '@/hooks/useParallax'
import { ParallaxImageProps } from '@/types'

export default function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.5,
}: ParallaxImageProps) {
  const ref = useParallax(speed)

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <div
        className="w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${src})` }}
        role="img"
        aria-label={alt}
      />
    </div>
  )
}
