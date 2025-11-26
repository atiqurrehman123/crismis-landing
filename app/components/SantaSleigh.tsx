'use client'

import { useState, useEffect } from 'react'

export default function SantaSleigh() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`
        fixed top-20 right-10 sm:top-24 sm:right-16 md:top-32 md:right-24
        z-30
        ${isVisible ? 'opacity-100' : 'opacity-0'}
      `}
      style={{
        animation: isVisible
          ? 'sleigh-enter 2s ease-out forwards, sleigh-float 3s ease-in-out infinite 2s'
          : 'none',
      }}
    >
      <svg
        width='120'
        height='80'
        viewBox='0 0 120 80'
        className='drop-shadow-2xl transition-all duration-300 hover:scale-110'
        style={{
          filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.6)) drop-shadow(0 0 30px rgba(255, 215, 0, 0.3))',
        }}
      >
        {/* Sleigh body */}
        <path
          d='M10 50 Q20 45 30 50 L90 50 Q100 45 110 50 L110 60 Q100 65 90 60 L30 60 Q20 65 10 60 Z'
          fill='#DC2626'
          stroke='#FFD700'
          strokeWidth='1.5'
        />

        {/* Sleigh runners */}
        <path
          d='M15 60 Q20 62 25 60 L35 60 Q40 62 45 60'
          stroke='#FFD700'
          strokeWidth='2'
          fill='none'
        />
        <path
          d='M75 60 Q80 62 85 60 L95 60 Q100 62 105 60'
          stroke='#FFD700'
          strokeWidth='2'
          fill='none'
        />

        {/* Presents in sleigh */}
        <rect x='35' y='45' width='15' height='12' fill='#16A34A' rx='2' />
        <rect x='52' y='48' width='12' height='10' fill='#FFD700' rx='2' />
        <rect x='66' y='46' width='14' height='11' fill='#DC2626' rx='2' />

        {/* Ribbons on presents */}
        <line
          x1='42'
          y1='45'
          x2='42'
          y2='57'
          stroke='#FFD700'
          strokeWidth='1'
        />
        <line
          x1='35'
          y1='51'
          x2='50'
          y2='51'
          stroke='#FFD700'
          strokeWidth='1'
        />
        <line
          x1='58'
          y1='48'
          x2='58'
          y2='58'
          stroke='#DC2626'
          strokeWidth='1'
        />
        <line
          x1='52'
          y1='53'
          x2='64'
          y2='53'
          stroke='#DC2626'
          strokeWidth='1'
        />
        <line
          x1='73'
          y1='46'
          x2='73'
          y2='57'
          stroke='#FFD700'
          strokeWidth='1'
        />
        <line
          x1='66'
          y1='51'
          x2='80'
          y2='51'
          stroke='#FFD700'
          strokeWidth='1'
        />
      </svg>
    </div>
  )
}
