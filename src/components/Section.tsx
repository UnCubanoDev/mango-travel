import { forwardRef } from 'react'
import { cn } from '@/utils/cn'
import { SectionProps } from '@/types'

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, className, id, fullHeight = true }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          'relative flex flex-col justify-center overflow-hidden',
          fullHeight ? 'min-h-screen md:min-h-screen' : '',
          className
        )}
      >
        {children}
      </section>
    )
  }
)

Section.displayName = 'Section'

export default Section
