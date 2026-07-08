import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/utils/cn'
import { VennDiagramProps } from '@/types'

gsap.registerPlugin(ScrollTrigger)

export default function VennDiagram({ circleA, circleB, intersection, below }: VennDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const circleARef = useRef<HTMLDivElement>(null)
  const circleBRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const belowRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.fromTo(
        circleARef.current,
        { scale: 0, opacity: 0, x: 40 },
        { scale: 1, opacity: 1, x: 0, duration: 1, ease: 'back.out(1.7)' }
      )
        .fromTo(
          circleBRef.current,
          { scale: 0, opacity: 0, x: -40 },
          { scale: 1, opacity: 1, x: 0, duration: 1, ease: 'back.out(1.7)' },
          '-=0.6'
        )
        .fromTo(
          centerRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' },
          '-=0.4'
        )
        .fromTo(
          belowRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.2'
        )
    })

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="flex flex-col items-center">
      <div className="relative w-72 h-64 md:w-96 md:h-80 lg:w-[500px] lg:h-[420px] mb-8 md:mb-12">
        <div
          ref={circleARef}
          className={cn(
            'absolute w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80',
            'rounded-full bg-primary/[0.06] border-2 border-primary/20',
            'flex flex-col items-center justify-center text-center p-4',
            'top-1/2 -translate-y-1/2 left-0 md:left-4 lg:left-8'
          )}
        >
          <span className="text-base md:text-lg lg:text-xl font-display font-bold text-near-black mb-2">
            {circleA.label}
          </span>
          {circleA.items.map((item) => (
            <span key={item} className="text-xs md:text-sm text-near-black/50 font-light">
              {item}
            </span>
          ))}
        </div>

        <div
          ref={circleBRef}
          className={cn(
            'absolute w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80',
            'rounded-full bg-accent/[0.06] border-2 border-accent/20',
            'flex flex-col items-center justify-center text-center p-4',
            'top-1/2 -translate-y-1/2 right-0 md:right-4 lg:right-8'
          )}
        >
          <span className="text-base md:text-lg lg:text-xl font-display font-bold text-near-black mb-2">
            {circleB.label}
          </span>
          {circleB.items.map((item) => (
            <span key={item} className="text-xs md:text-sm text-near-black/50 font-light">
              {item}
            </span>
          ))}
        </div>

        <div
          ref={centerRef}
          className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
            'w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24',
            'rounded-full bg-gradient-to-br from-primary to-accent',
            'flex items-center justify-center shadow-xl shadow-primary/20',
            'z-10'
          )}
        >
          <span className="text-white font-display font-bold text-sm md:text-base lg:text-lg">
            {intersection}
          </span>
        </div>
      </div>

      <p
        ref={belowRef}
        className="text-sm md:text-base lg:text-lg text-near-black/50 font-light text-center max-w-md leading-relaxed"
      >
        {below}
      </p>
    </div>
  )
}
