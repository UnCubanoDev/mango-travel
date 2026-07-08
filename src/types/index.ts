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
  disabled?: boolean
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

// Founders page types
export interface SectionTitleProps {
  children: React.ReactNode
  subtitle?: string
  className?: string
  align?: 'left' | 'center'
}

export interface FounderHeroProps {
  backgroundImage: string
  headline: string
  subheadline: string
  caption: string
  onContinue?: () => void
}

export interface StorySectionProps {
  id?: string
  headline: string
  subheadline?: string
  body: string | React.ReactNode
  side?: React.ReactNode
  sidePosition?: 'left' | 'right'
  className?: string
}

export interface VennDiagramProps {
  circleA: { label: string; items: string[] }
  circleB: { label: string; items: string[] }
  intersection: string
  below: string
}

export interface RoleCardProps {
  title: string
  responsibilities: string[]
  note?: string
}

export interface PrincipleCardProps {
  title: string
  description: string
  index: number
}

export interface GrowthPhase {
  title: string
  subtitle?: string
}

export interface GrowthRoadmapProps {
  phases: GrowthPhase[]
}

export interface CTASectionProps {
  headline: string
  buttons: { label: string; onClick?: () => void; variant?: 'primary' | 'secondary'; disabled?: boolean }[]
}

export interface RevealImageProps {
  src: string
  alt: string
  className?: string
}
