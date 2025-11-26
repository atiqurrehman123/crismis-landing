'use client'

import { useState, useEffect } from 'react'

const dailyMessages = [
  '🎄 Ho ho ho! Santa is getting ready!',
  '🎁 Only a few more sleeps until Christmas!',
  '❄️ The snow is falling, magic is near!',
  '🦌 The reindeer are practicing their flight!',
  "🎅 Santa's making his list and checking it twice!",
  '🌟 The stars are twinkling extra bright tonight!',
  '🍪 Cookies are baking in the North Pole!',
  '🎄 The Christmas tree is sparkling with joy!',
  '🎁 Presents are being wrapped with love!',
  '❄️ Winter wonderland is here!',
  "🦌 Rudolph's nose is glowing red!",
  "🎅 Santa's workshop is busy today!",
  '🌟 Magic is in the air tonight!',
  '🍪 Hot cocoa and cookies await!',
  '🎄 The stockings are hung with care!',
  '🎁 Elves are working extra hard!',
  '❄️ Snowflakes are dancing in the sky!',
  '🦌 The sleigh is being polished shiny!',
  '🎅 Christmas cheer is spreading everywhere!',
  '🌟 Dreams of sugar plums dance in heads!',
  '🍪 The gingerbread house is almost ready!',
  '🎄 Twinkling lights are everywhere!',
  '🎁 Wrapping paper is flying around!',
  '❄️ The North Pole is buzzing with excitement!',
  '🦌 Reindeer games are being played!',
  "🎅 Santa's beard is extra fluffy today!",
  '🌟 The Christmas star is shining bright!',
  '🍪 Candy canes are hanging on trees!',
  '🎄 The magic of Christmas is growing!',
  '🎁 Every day brings us closer to joy!',
  '❄️ Winter magic is all around us!',
]

export default function DailyMessage() {
  const [message, setMessage] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const today = new Date()
    const dayOfMonth = today.getDate()

    // Get message based on day of month (1-31)
    const messageIndex = (dayOfMonth - 1) % dailyMessages.length
    setMessage(dailyMessages[messageIndex])

    // Animate in
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`
        fixed bottom-4 left-1/2 transform -translate-x-1/2
        sm:bottom-6
        z-40
        max-w-xs sm:max-w-md md:max-w-lg
        w-[90%]
        transition-all duration-500
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{
        animation: isVisible ? 'message-appear 0.6s ease-out' : 'none',
      }}
    >
      <div
        className='
          glass-card
          rounded-3xl
          p-5 sm:p-6 md:p-7
          border border-yellow-400/30
          glass-card-hover
          relative overflow-hidden
          group
          shadow-2xl
        '
      >
        {/* Animated gradient overlay */}
        <div className='absolute inset-0 bg-gradient-to-br from-red-600/20 via-red-700/10 to-red-800/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
        
        {/* Animated border glow */}
        <div className='absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-yellow-400/0 via-yellow-400/50 to-yellow-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-[gradient-shift_3s_ease_infinite]' />
        
        {/* Particle effect on hover */}
        <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none'>
          <div className='absolute top-2 left-4 w-1 h-1 bg-yellow-400 rounded-full animate-[float-gentle_2s_ease-in-out_infinite]' />
          <div className='absolute top-4 right-6 w-1 h-1 bg-red-400 rounded-full animate-[float-gentle_2.5s_ease-in-out_infinite_0.5s]' />
          <div className='absolute bottom-3 left-8 w-1 h-1 bg-yellow-300 rounded-full animate-[float-gentle_2.2s_ease-in-out_infinite_1s]' />
        </div>
        
        <div className='flex items-center gap-3 relative z-10'>
          <div 
            className='text-3xl sm:text-4xl flex-shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
            style={{
              filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.4))'
            }}
          >
            {message.split(' ')[0]}
          </div>
          <p 
            className='modern-text text-sm sm:text-base md:text-lg font-semibold leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]'
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontWeight: 600,
              letterSpacing: '-0.01em',
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.98)',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.1)'
            }}
          >
            {message.split(' ').slice(1).join(' ')}
          </p>
        </div>
      </div>
    </div>
  )
}
