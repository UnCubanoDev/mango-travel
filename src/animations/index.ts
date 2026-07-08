import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const textReveal = (element: string, delay: number = 0) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  })

  tl.fromTo(
    element,
    { y: 60, opacity: 0, rotateX: -15 },
    { y: 0, opacity: 1, rotateX: 0, duration: 1.2, delay, ease: 'power4.out' }
  )

  return tl
}

export const staggerReveal = (elements: string, stagger: number = 0.1) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: elements,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
  })

  tl.fromTo(
    elements,
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger, ease: 'power3.out' }
  )

  return tl
}

export const scaleIn = (element: string, delay: number = 0) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  })

  tl.fromTo(
    element,
    { scale: 0.8, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1.2, delay, ease: 'power4.out' }
  )

  return tl
}

export const parallaxSpeed = (element: string, speed: number = 0.5) => {
  gsap.to(element, {
    y: () => window.innerHeight * speed * -1,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
}
