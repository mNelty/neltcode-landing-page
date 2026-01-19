'use client'

import React from "react"

import { Button } from '@/components/ui/button'
import { useSpotlight } from '@/hooks/use-spotlight'
import { cn } from '@/lib/utils'

interface SpotlightButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode
}

export function SpotlightButton({ children, className, ...props }: SpotlightButtonProps) {
  const { cardRef, spotlightStyle, handleMouseMove, handleMouseLeave } = useSpotlight()

  return (
    <Button
      ref={cardRef as any}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={spotlightStyle}
      className={cn('spotlight-card', className)}
      {...props}
    >
      {children}
    </Button>
  )
}
