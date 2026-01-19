'use client'

import React from "react"

import { useRef, useState } from 'react'

export function useSpotlight() {
  const cardRef = useRef<HTMLDivElement>(null)
  const [spotlightStyle, setSpotlightStyle] = useState({})

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setSpotlightStyle({
      '--spotlight-x': `${x}px`,
      '--spotlight-y': `${y}px`,
    } as React.CSSProperties)
  }

  const handleMouseLeave = () => {
    setSpotlightStyle({})
  }

  return {
    cardRef,
    spotlightStyle,
    handleMouseMove,
    handleMouseLeave,
  }
}
