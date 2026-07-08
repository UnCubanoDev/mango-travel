import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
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
import FoundersPage from '@/pages/FoundersPage'
import MockupsPage from '@/pages/MockupsPage'

gsap.registerPlugin(ScrollTrigger)

function MainPage() {
  const lenisRef = useLenis()

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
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

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/founders" element={<FoundersPage />} />
      <Route path="/mockups" element={<MockupsPage />} />
    </Routes>
  )
}
