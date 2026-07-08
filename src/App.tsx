import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLenis } from '@/hooks/useLenis'
import Footer from '@/components/Footer'
import Hero from '@/sections/Hero'
import Problem from '@/sections/Problem'
import Dana from '@/sections/Dana'
import Vision from '@/sections/Vision'
import WhatIsMango from '@/sections/WhatIsMango'
import Ecosystem from '@/sections/Ecosystem'
import Growth from '@/sections/Growth'
import Alliance from '@/sections/Alliance'
import Future from '@/sections/Future'
import Cta from '@/sections/Cta'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useLenis()

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [])

  return (
    <div className="relative bg-white">
      <main>
        <Hero />
        <Problem />
        <Dana />
        <Vision />
        <WhatIsMango />
        <Ecosystem />
        <Growth />
        <Alliance />
        <Future />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
