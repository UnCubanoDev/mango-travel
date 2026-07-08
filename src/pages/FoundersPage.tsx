import { useEffect } from 'react'
import { useLenis } from '@/hooks/useLenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronRight, MessageCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

import FounderHero from '@/components/founders/FounderHero'
import SectionTitle from '@/components/founders/SectionTitle'
import RevealImage from '@/components/founders/RevealImage'
import StorySection from '@/components/founders/StorySection'
import VennDiagram from '@/components/founders/VennDiagram'
import RoleCard from '@/components/founders/RoleCard'
import PrincipleCard from '@/components/founders/PrincipleCard'
import GrowthRoadmap from '@/components/founders/GrowthRoadmap'
import CTASection from '@/components/founders/CTASection'

import {
  VARADERO_SUNRISE,
  DANA_PORTRAIT,
  HERO,
  WHY_YOU,
  WHY_ME,
  WHY_US,
  OUR_VISION,
  YOUR_ROLE,
  MY_ROLE,
  THE_COMPANY,
  HOW_WE_GROW,
  PRINCIPLES,
  THE_OPPORTUNITY,
  BEFORE_PERCENTAGES,
  THE_QUESTION,
  FINAL_CTA,
} from '@/data/founders'

gsap.registerPlugin(ScrollTrigger)

export default function FoundersPage() {
  const lenisRef = useLenis()

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
    ScrollTrigger.refresh()
  }, [])

  const handleContinue = () => {
    const nextSection = document.getElementById('why-you')
    nextSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSchedule = () => {
    window.open('https://wa.me/5354173844', '_blank')
  }

  return (
    <div className="relative bg-white text-near-black">
      {/* ===== HERO ===== */}
      <FounderHero
        backgroundImage={VARADERO_SUNRISE}
        headline={HERO.headline}
        subheadline={HERO.subheadline}
        caption={HERO.caption}
        onContinue={handleContinue}
      />

      {/* ===== SECTION 1: Why you? ===== */}
      <StorySection
        id="why-you"
        headline={WHY_YOU.headline}
        subheadline={WHY_YOU.subheadline}
        body={
          <div>
            {WHY_YOU.body.split('\n\n').map((p, i) => (
              <p
                key={i}
                className={cn(
                  'text-sm md:text-base lg:text-lg leading-relaxed',
                   p === 'La confianza es un activo.' && 'text-near-black font-semibold',
                  i < WHY_YOU.body.split('\n\n').length - 1 && 'mb-4'
                )}
              >
                {p}
              </p>
            ))}
          </div>
        }
        side={
          <RevealImage
            src={DANA_PORTRAIT}
            alt="Dana"
            className="w-full max-w-sm mx-auto aspect-[3/4]"
          />
        }
        sidePosition="left"
      />

      {/* ===== SECTION 2: Why me? ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle align="left" className="mb-12 md:mb-16">
            {WHY_ME.headline}
          </SectionTitle>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24">
            <div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-near-black mb-6 md:mb-8">
                {WHY_ME.leftTitle}
              </h3>
              <ul className="space-y-3">
                {WHY_ME.leftItems.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm md:text-base lg:text-lg text-near-black/60 font-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/30 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-near-black mb-6 md:mb-8">
                {WHY_ME.rightTitle}
              </h3>
              <div className="text-sm md:text-base lg:text-lg text-near-black/50 font-light leading-relaxed space-y-4">
                {WHY_ME.rightBody.split('\n\n').map((p, i) => (
                  <p key={i}>
                    {p === "No quiero construir otra aplicación." ? (
                      <span className="text-near-black font-medium">{p}</span>
                    ) : (
                      p
                    )}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: Why us? ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-16 md:mb-20">
            {WHY_US.headline}
          </SectionTitle>

          <VennDiagram
            circleA={WHY_US.circleA}
            circleB={WHY_US.circleB}
            intersection={WHY_US.intersection}
            below={WHY_US.below}
          />
        </div>
      </section>

      {/* ===== SECTION 4: Our Vision ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-12 md:mb-16">
            {OUR_VISION.headline}
          </SectionTitle>

          <div className="text-center">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-near-black/40 font-light leading-relaxed max-w-3xl mx-auto">
              {OUR_VISION.body.split('\n\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  <span
                    className={cn(
                      line === 'Abre Mango.' && 'text-near-black font-semibold',
                      line === 'Imagina esto...' && 'text-near-black/60'
                    )}
                  >
                    {line}
                  </span>
                  {i < OUR_VISION.body.split('\n\n').length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: Your Role ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-10 md:mb-12">
            {YOUR_ROLE.headline}
          </SectionTitle>

          <RoleCard
            title={YOUR_ROLE.title}
            responsibilities={YOUR_ROLE.responsibilities}
            note={YOUR_ROLE.note}
          />
        </div>
      </section>

      {/* ===== SECTION 6: My Role ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-10 md:mb-12">
            {MY_ROLE.headline}
          </SectionTitle>

          <RoleCard
            title={MY_ROLE.title}
            responsibilities={MY_ROLE.responsibilities}
          />
        </div>
      </section>

      {/* ===== SECTION 7: The Company ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-16 md:mb-20">
            {THE_COMPANY.headline}
          </SectionTitle>

          <div className="flex flex-col items-center gap-4 md:gap-6">
            {THE_COMPANY.steps.map((step, i) => (
              <div key={step} className="flex flex-col items-center">
                <div
                  className={cn(
                    'glass-card rounded-xl px-6 py-3 md:px-8 md:py-4 text-center',
                    'text-sm md:text-base lg:text-lg font-medium text-near-black/70'
                  )}
                >
                  {step}
                </div>
                {i < THE_COMPANY.steps.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-near-black/20 my-1 rotate-90 md:rotate-0" />
                )}
              </div>
            ))}
          </div>

          <p className="text-sm md:text-base lg:text-lg text-near-black/40 font-light text-center max-w-xl mx-auto mt-10 md:mt-14 leading-relaxed">
            {THE_COMPANY.body}
          </p>
        </div>
      </section>

      {/* ===== SECTION 8: How we grow ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-5xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-12 md:mb-16">
            Cómo crecemos
          </SectionTitle>

          <GrowthRoadmap phases={HOW_WE_GROW} />
        </div>
      </section>

      {/* ===== SECTION 9: Principles ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-12 md:mb-16">
            Principios
          </SectionTitle>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {PRINCIPLES.map((principle, i) => (
              <PrincipleCard
                key={principle.title}
                title={principle.title}
                description={principle.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 10: The Opportunity ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full py-16 md:py-24">
          <SectionTitle className="mb-16 md:mb-20">
            {THE_OPPORTUNITY.headline}
          </SectionTitle>

          <div className="flex flex-col items-center gap-6 md:gap-8">
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {THE_OPPORTUNITY.items.top.map((item) => (
                <div
                  key={item}
                  className="glass-card rounded-full px-6 py-3 md:px-8 md:py-4 text-sm md:text-base lg:text-lg font-medium text-near-black/70"
                >
                  {item}
                </div>
              ))}
            </div>

            <ChevronRight className="w-5 h-5 text-near-black/20 rotate-90" />

            <div className="glass rounded-full px-8 py-4 md:px-12 md:py-5 text-base md:text-xl lg:text-2xl font-display font-bold text-gradient">
              {THE_OPPORTUNITY.items.center}
            </div>

            <ChevronRight className="w-5 h-5 text-near-black/20 rotate-90" />

            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {THE_OPPORTUNITY.items.bottom.map((item) => (
                <div
                  key={item}
                  className="glass-card rounded-full px-6 py-3 md:px-8 md:py-4 text-sm md:text-base lg:text-lg font-medium text-near-black/70"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 11: Before percentages... ===== */}
      <section className="min-h-screen bg-white flex items-center">
        <div className="max-w-3xl mx-auto px-6 w-full py-16 md:py-24 text-center">
          <SectionTitle className="mb-10 md:mb-12">
            {BEFORE_PERCENTAGES.headline}
          </SectionTitle>

          <div className="text-sm md:text-base lg:text-lg text-near-black/50 font-light leading-relaxed space-y-4 max-w-xl mx-auto">
            {BEFORE_PERCENTAGES.body.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 12: The Question ===== */}
      <section className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-base md:text-lg lg:text-xl text-near-black/30 font-light mb-8 md:mb-10">
            {THE_QUESTION.headline}
          </p>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-near-black/50 font-light leading-relaxed max-w-2xl mx-auto">
            {THE_QUESTION.body.split('\n\n')[0]}
            <br />
            <span className="text-near-black font-medium">
              {THE_QUESTION.body.split('\n\n')[1]}
            </span>
          </p>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <CTASection
        headline={FINAL_CTA.headline}
        buttons={[
          { label: 'Agendar una reunión', variant: 'primary', onClick: handleSchedule },
          { label: 'Ver Mockups', variant: 'secondary', onClick: () => window.location.hash = '#/mockups' },
        ]}
      />

      {/* ===== FOOTER ===== */}
      <footer className="py-12 md:py-20 px-6 md:px-12 border-t border-near-black/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-2xl font-display font-bold tracking-tight">MANGO</span>
          <div className="flex items-center gap-2 text-sm text-near-black/40">
            <span>Confidencial — Para Dana</span>
          </div>
          <span className="text-sm text-near-black/30">
            &copy; {new Date().getFullYear()} Mango Travel
          </span>
        </div>
      </footer>

      {/* ===== STICKY WHATSAPP BAR ===== */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-white/80 backdrop-blur-xl border-t border-near-black/5 shadow-2xl shadow-black/5">
          <div className="max-w-4xl mx-auto px-6 py-3 md:py-4 flex items-center justify-between gap-4">
            <span className="text-sm md:text-base text-near-black/50 font-light hidden sm:block">
              Construyamos algo que la gente recuerde.
            </span>
            <button
              onClick={handleSchedule}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white rounded-full px-5 md:px-8 py-2.5 md:py-3 text-sm md:text-base font-medium transition-all duration-300 shadow-lg shadow-primary/20 ml-auto sm:ml-0"
            >
              <MessageCircle className="w-4 h-4" />
              Agendar una reunión
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
