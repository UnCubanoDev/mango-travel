import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Camera, Store, Sparkles, Heart, FileText } from 'lucide-react'
import { ECOSYSTEM_NODES } from '@/data/content'

const iconMap = [Users, Camera, Store, Sparkles, Heart, FileText]

interface NodePosition {
  x: number
  y: number
}

export default function Ecosystem() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [positions, setPositions] = useState<NodePosition[]>([])

  useEffect(() => {
    const updatePositions = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h) * 0.3
      const n = ECOSYSTEM_NODES.length

      const pos = ECOSYSTEM_NODES.map((_, i) => {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2
        return {
          x: cx + radius * Math.cos(angle),
          y: cy + radius * Math.sin(angle),
        }
      })
      setPositions(pos)
    }

    updatePositions()
    window.addEventListener('resize', updatePositions)
    return () => window.removeEventListener('resize', updatePositions)
  }, [])

  return (
    <section id="ecosystem" className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 min-h-screen flex flex-col justify-center">
        <motion.div
          className="text-center mb-8 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-near-black mb-4 md:mb-6 leading-[1.05]">
            El <span className="text-gradient">Ecosistema</span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-near-black/40 max-w-xl mx-auto font-light">
            Una red autosostenible que crece con cada conexión.
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="relative w-full aspect-square max-w-[500px] mx-auto"
        >
          {ECOSYSTEM_NODES.map((node, i) => {
            const Icon = iconMap[i]
            const pos = positions[i]
            if (!pos) return null

            return (
              <motion.div
                key={node.label}
                className="absolute flex flex-col items-center gap-1.5 md:gap-2"
                style={{
                  left: pos.x,
                  top: pos.y,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-11 h-11 md:w-14 md:h-14 rounded-full glass flex items-center justify-center shadow-md">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <span className="text-[10px] md:text-xs font-semibold text-near-black/80 whitespace-nowrap">
                  {node.label}
                </span>
              </motion.div>
            )
          })}

          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl shadow-primary/20">
              <span className="text-xl md:text-2xl font-display font-bold text-white drop-shadow-sm">M</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
