'use client'

import { useState, useEffect } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [prevTime, setPrevTime] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      const now = new Date()
      const currentYear = now.getFullYear()
      let christmas = new Date(currentYear, 11, 25) // December 25

      // If Christmas has passed this year, set it for next year
      if (now > christmas) {
        christmas = new Date(currentYear + 1, 11, 25)
      }

      const difference = christmas.getTime() - now.getTime()

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        }
      }

      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    const updateTimer = () => {
      const newTime = calculateTimeLeft()
      setPrevTime(timeLeft)
      setTimeLeft(newTime)
    }

    // Initial calculation
    updateTimer()

    // Update every second
    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0')
  }

  const TimeUnit = ({
    label,
    value,
    prevValue,
  }: {
    label: string
    value: number
    prevValue: number
  }) => {
    const [isFlipping, setIsFlipping] = useState(false)

    useEffect(() => {
      if (value !== prevValue) {
        setIsFlipping(true)
        const timer = setTimeout(() => setIsFlipping(false), 600)
        return () => clearTimeout(timer)
      }
    }, [value, prevValue])

    return (
      <div className='flex flex-col items-center gap-3'>
        <div className='relative group'>
          <div
            className={`
              relative w-20 h-24 sm:w-24 sm:h-28 md:w-28 md:h-32
              glass-card
              rounded-3xl
              flex items-center justify-center
              overflow-hidden
              transition-all duration-500
              ${isFlipping ? 'animate-[flip_0.6s_ease-in-out]' : ''}
              hover:scale-110 hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] hover:-translate-y-1
              group
            `}
            style={{
              perspective: '1000px',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Modern gradient overlay */}
            <div className='absolute inset-0 bg-gradient-to-br from-red-600/50 via-red-700/40 to-red-800/50 group-hover:from-red-600/60 group-hover:via-red-700/50 group-hover:to-red-800/60 transition-all duration-500' />
            <div className='absolute inset-0 bg-gradient-to-t from-yellow-400/15 via-transparent to-transparent group-hover:from-yellow-400/25 transition-all duration-500' />
            
            {/* Modern border glow */}
            <div className='absolute inset-0 rounded-3xl border border-yellow-400/0 group-hover:border-yellow-400/40 transition-all duration-500 pointer-events-none' />

            {/* Shimmer effect */}
            <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
              <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-[shimmer_2s_infinite]' />
            </div>

            {/* Number */}
            <span
              className='text-4xl sm:text-5xl md:text-6xl font-black text-white relative z-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
              style={{
                fontFamily: 'var(--font-poppins), sans-serif',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                textShadow:
                  '0 0 20px rgba(255, 255, 255, 0.7), 0 0 30px rgba(255, 215, 0, 0.5), 0 4px 12px rgba(0, 0, 0, 0.4), 0 0 50px rgba(255, 215, 0, 0.2)',
              }}
            >
              {formatNumber(value)}
            </span>

            {/* Top half (flip effect) */}
            <div
              className={`
                absolute top-0 left-0 right-0 h-1/2
                bg-gradient-to-b from-red-700/60 to-red-600/40
                origin-bottom
                backdrop-blur-sm
                ${isFlipping ? 'animate-[flip_0.6s_ease-in-out]' : ''}
              `}
              style={{
                transform: isFlipping ? 'rotateX(90deg)' : 'rotateX(0deg)',
                transition: 'transform 0.6s ease-in-out',
              }}
            />
          </div>
        </div>
        <span 
          className='modern-label text-xs sm:text-sm md:text-base font-semibold text-yellow-300/95 uppercase tracking-[0.15em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]'
          style={{
            fontFamily: 'var(--font-inter), sans-serif',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textShadow: '0 0 10px rgba(255, 215, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.5)'
          }}
        >
          {label}
        </span>
      </div>
    )
  }

  return (
    <div className='flex flex-col items-center gap-8 sm:gap-10'>
      <div className='flex flex-wrap justify-center gap-5 sm:gap-7 md:gap-10 relative'>
        <TimeUnit
          label='Days'
          value={timeLeft.days}
          prevValue={prevTime.days}
        />
        <TimeUnit
          label='Hours'
          value={timeLeft.hours}
          prevValue={prevTime.hours}
        />
        <TimeUnit
          label='Minutes'
          value={timeLeft.minutes}
          prevValue={prevTime.minutes}
        />
        <TimeUnit
          label='Seconds'
          value={timeLeft.seconds}
          prevValue={prevTime.seconds}
        />
      </div>
    </div>
  )
}
