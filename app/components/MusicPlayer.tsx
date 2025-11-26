'use client'

import { useState, useEffect, useRef } from 'react'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasUserInteracted, setHasUserInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio()
    // User will need to add their own audio file to /public/jingle-bells.mp3
    audioRef.current.src = '/jingle-bells.mp3'
    audioRef.current.loop = true
    audioRef.current.volume = 0.5

    // Handle audio errors gracefully
    audioRef.current.addEventListener('error', () => {
      console.log(
        'Audio file not found. Please add jingle-bells.mp3 to the public folder.'
      )
    })

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (!hasUserInteracted) {
      setHasUserInteracted(true)
    }

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().catch((error) => {
        console.log('Could not play audio:', error)
        setIsPlaying(false)
      })
      setIsPlaying(true)
    }
  }

  return (
    <button
      onClick={toggleMusic}
      className='fixed top-4 right-4 sm:top-6 sm:right-6 z-50
                 w-12 h-12 sm:w-14 sm:h-14
                 bg-gradient-to-br from-red-600 to-red-800
                 rounded-full
                 flex items-center justify-center
                 shadow-2xl
                 hover:scale-110
                 active:scale-95
                 transition-all duration-300
                 glow-box
                 border-2 border-yellow-400/50'
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
    >
      {isPlaying ? (
        <svg
          className='w-6 h-6 sm:w-7 sm:h-7 text-white'
          fill='currentColor'
          viewBox='0 0 24 24'
        >
          <path d='M6 4h4v16H6V4zm8 0h4v16h-4V4z' />
        </svg>
      ) : (
        <svg
          className='w-6 h-6 sm:w-7 sm:h-7 text-white ml-1'
          fill='currentColor'
          viewBox='0 0 24 24'
        >
          <path d='M8 5v14l11-7z' />
        </svg>
      )}
    </button>
  )
}
