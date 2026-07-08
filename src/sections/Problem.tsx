import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Instagram,
  Music2,
  Facebook,
  MessageCircle,
  Map,
  Globe,
} from 'lucide-react'
import { PROBLEM_APPS, CUBA_STREET } from '@/data/content'

gsap.registerPlugin(ScrollTrigger)

const icons = [Instagram, Music2, Facebook, MessageCircle, Map, Globe]

const POSITIONS = [
  { x: -250, y: -180 },
  { x: 250, y: -160 },
  { x: -280, y: 40 },
  { x: 280, y: 20 },
  { x: -220, y: 180 },
  { x: 220, y: 160 },
]

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null)
  const appsRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = appsRef.current?.children
      if (!cards || !sectionRef.current || !centerRef.current) return

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const p = Math.min(self.progress * 2, 1)
          const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2

          Array.from(cards).forEach((card, i) => {
            const pos = POSITIONS[i]
            gsap.set(card, {
              x: pos.x * (1 - ease),
              y: pos.y * (1 - ease),
              opacity: p < 0.1 ? 1 : Math.min(1, (1 - p) * 2),
              scale: 1 - p * 0.15,
            })
          })

          gsap.set(centerRef.current!, {
            scale: ease,
            opacity: ease,
          })
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative min-h-screen flex flex-col items-center justify-center bg-white overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${CUBA_STREET})` }} />
      </div>
      <div className="text-center mb-12 md:mb-24 px-6 z-10">
        <h2 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-near-black mb-4 md:mb-6 leading-[1.05]">
          Descubrir Cuba hoy
          <br />
          <span className="text-gradient">es un caos.</span>
        </h2>
        <p className="text-base md:text-lg lg:text-xl text-near-black/40 max-w-xl mx-auto font-light">
          Todo está disperso. Nada conecta.
        </p>
      </div>

      <div className="relative w-full max-w-[500px] h-[380px] md:h-[420px] mx-auto">
        <div
          ref={appsRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          {PROBLEM_APPS.map((app, i) => {
            const Icon = icons[i]
            return (
              <div
                key={app}
                className="absolute glass rounded-xl md:rounded-2xl px-4 py-3 md:px-5 md:py-4 flex items-center gap-2.5 shadow-lg shadow-black/5"
                style={{
                  transform: `translate(${POSITIONS[i].x}px, ${POSITIONS[i].y}px)`,
                }}
              >
                <Icon className="w-4 h-4 md:w-5 md:h-5 text-near-black/60" />
                <span className="text-sm md:text-base font-medium text-near-black/80 whitespace-nowrap">
                  {app}
                </span>
              </div>
            )
          })}
        </div>

        <div
          ref={centerRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/20 scale-0 opacity-0"
        >
          <span className="text-xl md:text-3xl font-display font-bold text-white drop-shadow-sm">
            M
          </span>
        </div>
      </div>
    </section>
  )
}
