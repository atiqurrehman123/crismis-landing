'use client'

import { useState, useEffect, useRef } from 'react'

interface VolumeControlProps {
  audioRef: React.RefObject<HTMLAudioElement | null>
  isPlaying: boolean
}

export default function VolumeControl({ audioRef, isPlaying }: VolumeControlProps) {
  const [volume, setVolume] = useState(0.5)
  const [isHovered, setIsHovered] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume, audioRef])

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleSliderClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return
    
    const rect = sliderRef.current.getBoundingClientRect()
    const y = e.clientY - rect.top
    const height = rect.height
    const newVolume = Math.max(0, Math.min(1, 1 - (y / height)))
    
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons === 1 && sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect()
      const y = e.clientY - rect.top
      const height = rect.height
      const newVolume = Math.max(0, Math.min(1, 1 - (y / height)))
      
      setVolume(newVolume)
      if (audioRef.current) {
        audioRef.current.volume = newVolume
      }
    }
  }

  return (
    <div
      className='fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Volume Icon */}
      <div className='w-10 h-10 flex items-center justify-center rounded-full glass-card border border-yellow-400/30 transition-all duration-300 hover:scale-110'>
        {volume === 0 ? (
          <svg className='w-5 h-5 text-yellow-400' fill='currentColor' viewBox='0 0 24 24'>
            <path d='M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z' />
          </svg>
        ) : volume < 0.5 ? (
          <svg className='w-5 h-5 text-yellow-400' fill='currentColor' viewBox='0 0 24 24'>
            <path d='M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z' />
          </svg>
        ) : (
          <svg className='w-5 h-5 text-yellow-400' fill='currentColor' viewBox='0 0 24 24'>
            <path d='M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z' />
          </svg>
        )}
      </div>

      {/* Vertical Slider */}
      <div
        ref={sliderRef}
        className='relative w-12 h-48 bg-black/20 backdrop-blur-sm rounded-full border border-yellow-400/20 p-2 cursor-pointer transition-all duration-300 hover:border-yellow-400/40 hover:bg-black/30 select-none'
        onClick={handleSliderClick}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseMove}
      >
        {/* Track */}
        <div className='relative w-full h-full flex flex-col justify-end'>
          {/* Filled portion */}
          <div
            className='w-full bg-gradient-to-t from-yellow-400 via-yellow-500 to-red-500 rounded-full transition-all duration-200 relative'
            style={{ height: `${volume * 100}%` }}
          >
            {/* Glow effect */}
            <div className='absolute inset-0 bg-gradient-to-t from-yellow-400/50 to-transparent rounded-full blur-sm' />
          </div>
          
          {/* Slider handle */}
          <div
            className='absolute w-8 h-8  left-1.5 bg-yellow-400 rounded-full border-2 border-white shadow-lg transition-all duration-200 hover:scale-110 hover:bg-yellow-300'
            style={{
              bottom: `${volume * 90}%`,
              transform: 'translateY(50%)',
            }}
          >
            <div className='absolute inset-0 bg-gradient-to-br from-white/50 to-transparent rounded-full' />
          </div>
        </div>
      </div>

      {/* Volume percentage display */}
      {isHovered && (
        <div className='glass-card px-3 py-1 rounded-lg border border-yellow-400/30 text-yellow-400 text-xs font-semibold min-w-[3rem] text-center transition-all duration-300'>
          {Math.round(volume * 100)}%
        </div>
      )}

      {/* Hidden input for accessibility */}
      <input
        type='range'
        min='0'
        max='1'
        step='0.01'
        value={volume}
        onChange={handleVolumeChange}
        className='sr-only'
        aria-label='Volume control'
      />
    </div>
  )
}

