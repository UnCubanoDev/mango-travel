import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLenis } from '@/hooks/useLenis'
import { MessageCircle, ArrowLeft } from 'lucide-react'
import DeviceMockup from '@/components/DeviceMockup'
import SectionTitle from '@/components/founders/SectionTitle'
import mapImg from '@/assets/map.png'
import mockupImg from '@/assets/mockup.png'
import { CUBA_BEACH, CUBA_STREET, CUBA_CAR } from '@/data/content'

export default function MockupsPage() {
  const lenisRef = useLenis()
  const navigate = useNavigate()

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [])

  const handleSchedule = () => {
    window.open('https://wa.me/5354173844', '_blank')
  }

  return (
    <div className="relative bg-white text-near-black min-h-screen">
      {/* Back button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/founders')}
          className="flex items-center gap-2 text-sm text-near-black/40 hover:text-near-black/70 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-28">
        <SectionTitle className="mb-4">
          Mockups de la Plataforma
        </SectionTitle>
        <p className="text-sm md:text-base text-near-black/40 font-light text-center max-w-lg mx-auto mb-12 md:mb-16">
          Así es como Mango se verá. Una interfaz limpia, centrada en contenido auténtico y recomendaciones de confianza.
        </p>

        {/* Main mockup */}
        <div className="flex justify-center mb-16 md:mb-24">
          <DeviceMockup type="phone" className="shadow-2xl">
            <img
              src={mockupImg}
              alt="Mango App - Pantalla principal"
              className="w-full h-full object-cover"
            />
          </DeviceMockup>
          <DeviceMockup type="phone" className="shadow-2xl">
            <img
              src={mapImg}
              alt="Mango App - Pantalla principal"
              className="w-full h-full object-cover"
            />
          </DeviceMockup>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              title: 'Feed de Contenido',
              desc: 'Descubre lugares a través de historias reales de creadores en los que confías.',
              image: CUBA_STREET,
            },
            {
              title: 'Mapa Interactivo',
              desc: 'Explora Cuba con recomendaciones verificadas por la comunidad.',
              image: CUBA_BEACH,
            },
            {
              title: 'Experiencias',
              desc: 'Reserva momentos únicos seleccionados por creadores locales.',
              image: CUBA_CAR,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-base md:text-lg font-display font-bold text-near-black mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-near-black/50 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky WhatsApp bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-white/80 backdrop-blur-xl border-t border-near-black/5 shadow-2xl shadow-black/5">
          <div className="max-w-4xl mx-auto px-6 py-3 md:py-4 flex items-center justify-end">
            <button
              onClick={handleSchedule}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white rounded-full px-5 md:px-8 py-2.5 md:py-3 text-sm md:text-base font-medium transition-all duration-300 shadow-lg shadow-primary/20"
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
