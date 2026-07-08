import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(options?: {
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      direction = 'up',
      delay = 0,
      duration = 1.2,
      distance = 60,
      once = true,
    } = options || {}

    const vars: gsap.TweenVars = {
      opacity: 0,
      duration,
      delay,
      ease: 'power4.out',
    }

    switch (direction) {
      case 'up':
        vars.y = distance
        break
      case 'down':
        vars.y = -distance
        break
      case 'left':
        vars.x = distance
        break
      case 'right':
        vars.x = -distance
        break
      case 'none':
        break
    }

    const anim = gsap.from(el, {
      ...vars,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: once ? 'play none none none' : 'play none none reverse',
      },
    })

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [options])

  return ref
}
