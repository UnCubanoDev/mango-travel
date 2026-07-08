import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-12 md:py-20 px-6 md:px-12 border-t border-near-black/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-2xl font-display font-bold tracking-tight">
          MANGO
        </span>
        <div className="flex items-center gap-2 text-sm text-near-black/40">
          <span>Hecho con</span>
          <Heart className="w-3.5 h-3.5 text-secondary" />
          <span>para lo que viene</span>
        </div>
        <span className="text-sm text-near-black/30">
          &copy; {new Date().getFullYear()} Mango Travel
        </span>
      </div>
    </footer>
  )
}
