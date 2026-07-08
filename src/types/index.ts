export interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  fullHeight?: boolean
}

export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  className?: string
}

export interface GlassCardProps {
  children: React.ReactNode
  className?: string
}

export interface DeviceMockupProps {
  children?: React.ReactNode
  className?: string
  type?: 'phone' | 'laptop'
}

export interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
}

export interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
}

export interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  speed?: number
}

export interface TimelineItem {
  year: string
  title: string
  description: string
}

export interface EcosystemNode {
  label: string
  description: string
  icon: string
}
