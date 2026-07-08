import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/utils/cn'
import { AnimatedTextProps } from '@/types'

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedText({
  text,
  className,
  delay = 0,
  as: Tag = 'h2',
}: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const anim = gsap.fromTo(
      el,
      { y: 80, opacity: 0, rotateX: -15 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.2,
        delay,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [delay])

  return (
    <div ref={ref} className={cn('opacity-0', className)}>
      <Tag className="font-display">{text}</Tag>
    </div>
  )
}
