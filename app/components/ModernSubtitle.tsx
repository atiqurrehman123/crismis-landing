'use client'

export default function ModernSubtitle() {
  return (
    <div className='w-full max-w-4xl mx-auto px-4 relative'>
      {/* Modern decorative elements */}
      <div className='absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-transparent via-yellow-400/50 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
      <div className='absolute -right-4 top-1/2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-transparent via-yellow-400/50 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
      
      {/* Animated underline effect */}
      <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent group-hover:w-full transition-all duration-1000 rounded-full' />
      
      <p 
        className='
          modern-text
          text-xl sm:text-2xl md:text-3xl lg:text-4xl
          font-semibold
          text-center
          text-white/95
          leading-relaxed
          relative
          group
          px-6 py-3
        '
        style={{
          fontFamily: 'var(--font-inter), sans-serif',
          fontWeight: 600,
          letterSpacing: '-0.02em',
          lineHeight: 1.4,
          textShadow: '0 2px 12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 215, 0, 0.2)',
          transition: 'all 0.3s ease'
        }}
      >
        <span className='relative inline-block transition-transform duration-300 group-hover:scale-105'>
          <span className='absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-transparent to-yellow-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
          Counting down to the most magical day of the year!
        </span>
      </p>
    </div>
  )
}

