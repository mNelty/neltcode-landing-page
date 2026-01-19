'use client'

import React from "react"

import { Card } from '@/components/ui/card'
import { useSpotlight } from '@/hooks/use-spotlight'
import { cn } from '@/lib/utils'

interface SpotlightCardProps extends React.ComponentProps<typeof Card> {
  children: React.ReactNode
}

export function SpotlightCard({ children, className, ...props }: SpotlightCardProps) {
  const { cardRef, spotlightStyle, handleMouseMove, handleMouseLeave } = useSpotlight()

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={spotlightStyle}
      className={cn('spotlight-card', className)}
      {...props}
    >
      {children}
    </Card>
  )
}
