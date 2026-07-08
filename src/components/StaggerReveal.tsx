import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/utils/cn'

gsap.registerPlugin(ScrollTrigger)

interface StaggerRevealProps {
  children: React.ReactNode[]
  className?: string
  stagger?: number
  as?: 'div' | 'ul' | 'ol'
}

export default function StaggerReveal({
  children,
  className,
  stagger = 0.1,
  as: Tag = 'div',
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const items = el.children
    const anim = gsap.fromTo(
      items,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger,
        ease: 'power3.out',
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
  }, [stagger])

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children.map((child, i) => (
        <div key={i} className="opacity-0">
          {child}
        </div>
      ))}
    </Tag>
  )
}
