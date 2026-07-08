import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/utils/cn'
import { RevealImageProps } from '@/types'

gsap.registerPlugin(ScrollTrigger)

export default function RevealImage({ src, alt, className }: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const anim = gsap.fromTo(
      el,
      { scale: 1.1, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
      {
        scale: 1,
        opacity: 1,
        clipPath: 'inset(0 0 0 0)',
        duration: 1.8,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn('overflow-hidden rounded-2xl', className)}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  )
}
