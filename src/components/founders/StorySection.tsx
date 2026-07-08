import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/utils/cn'
import { StorySectionProps } from '@/types'

gsap.registerPlugin(ScrollTrigger)

export default function StorySection({
  id,
  headline,
  subheadline,
  body,
  side,
  sidePosition = 'right',
  className,
}: StorySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return

    const paragraphs = el.querySelectorAll('p')
    if (!paragraphs.length) return

    paragraphs.forEach((p, i) => {
      gsap.fromTo(
        p,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: p,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn('min-h-screen bg-white flex items-center', className)}
    >
      <div className="max-w-6xl mx-auto px-6 w-full py-16 md:py-24">
        {subheadline && (
          <span className="text-xs md:text-sm font-medium tracking-[0.3em] uppercase text-near-black/30 block mb-4 md:mb-6">
            {subheadline}
          </span>
        )}
        <div
          className={cn(
            'flex flex-col gap-8 md:gap-16',
            side
              ? 'md:grid md:grid-cols-2 md:items-center'
              : 'max-w-3xl mx-auto text-center'
          )}
        >
          <div
            className={cn(
              side ? (sidePosition === 'left' ? 'md:order-2' : 'md:order-1') : undefined
            )}
          >
            <h2 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-near-black leading-[1.1] mb-6 md:mb-8">
              {headline}
            </h2>
            <div
              ref={textRef}
              className="text-sm md:text-base lg:text-lg text-near-black/50 font-light leading-relaxed space-y-4"
            >
              {typeof body === 'string'
                ? body.split('\n\n').map((p, i) => <p key={i}>{p}</p>)
                : body}
            </div>
          </div>

          {side && (
            <div
              className={cn(
                sidePosition === 'left' ? 'md:order-1' : 'md:order-2'
              )}
            >
              {side}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
