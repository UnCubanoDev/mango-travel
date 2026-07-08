import { motion } from 'framer-motion'
import { Map, Camera, Sparkles, Heart } from 'lucide-react'
import DeviceMockup from '@/components/DeviceMockup'
import { MANGO_FEATURES } from '@/data/content'
import mockupImg from '@/assets/mockup.png'

const featureIcons = [Map, Camera, Sparkles, Heart]

export default function WhatIsMango() {
  return (
    <section id="what-is-mango" className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 min-h-screen flex flex-col justify-center">
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-near-black mb-4 md:mb-6 leading-[1.05]">
            ¿Qué es <span className="text-gradient">Mango</span>?
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-near-black/40 max-w-xl mx-auto font-light">
            Tu guía personal de Cuba, impulsada por personas de confianza.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
          <div className="order-2 md:order-1">
            <DeviceMockup type="phone">
              <img
                src={mockupImg}
                alt="Mango app mockup"
                className="w-full h-full object-cover"
              />
            </DeviceMockup>
          </div>

          <div className="order-1 md:order-2 space-y-6 md:space-y-8">
            {MANGO_FEATURES.map((feature, i) => {
              const Icon = featureIcons[i]
              return (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4 md:gap-5"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-near-black mb-0.5 md:mb-1">{feature.title}</h3>
                    <p className="text-sm md:text-base text-near-black/50 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
