'use client'

import { useEffect, useState } from 'react'

interface Snowflake {
  id: number
  left: number
  animationDuration: number
  animationDelay: number
  size: number
  drift: number
  layer: 'fast' | 'normal' | 'slow'
}

export default function Snowfall() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([])

  useEffect(() => {
    // Create snowflakes for different layers
    const createSnowflakes = (): Snowflake[] => {
      const flakes: Snowflake[] = []

      // Fast layer (closer, larger, faster)
      for (let i = 0; i < 30; i++) {
        flakes.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: 8 + Math.random() * 4, // 8-12 seconds
          animationDelay: Math.random() * 5,
          size: 4 + Math.random() * 3, // 4-7px
          drift: (Math.random() - 0.5) * 100,
          layer: 'fast',
        })
      }

      // Normal layer (medium)
      for (let i = 30; i < 60; i++) {
        flakes.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: 12 + Math.random() * 6, // 12-18 seconds
          animationDelay: Math.random() * 8,
          size: 3 + Math.random() * 2, // 3-5px
          drift: (Math.random() - 0.5) * 80,
          layer: 'normal',
        })
      }

      // Slow layer (farther, smaller, slower)
      for (let i = 60; i < 90; i++) {
        flakes.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: 18 + Math.random() * 8, // 18-26 seconds
          animationDelay: Math.random() * 10,
          size: 2 + Math.random() * 2, // 2-4px
          drift: (Math.random() - 0.5) * 60,
          layer: 'slow',
        })
      }

      return flakes
    }

    setSnowflakes(createSnowflakes())
  }, [])

  const getAnimationName = (layer: string) => {
    switch (layer) {
      case 'fast':
        return 'snowfall-fast'
      case 'slow':
        return 'snowfall-slow'
      default:
        return 'snowfall'
    }
  }

  return (
    <div className='fixed inset-0 pointer-events-none overflow-hidden z-0'>
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className='absolute top-0 rounded-full bg-white opacity-80'
          style={
            {
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              boxShadow: `0 0 ${flake.size * 2}px rgba(255, 255, 255, 0.8)`,
              animation: `${getAnimationName(flake.layer)} ${
                flake.animationDuration
              }s linear infinite`,
              animationDelay: `${flake.animationDelay}s`,
              '--snow-drift': `${flake.drift}px`,
              '--snow-drift-slow': `${flake.drift * 0.6}px`,
              '--snow-drift-fast': `${flake.drift * 1.4}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
