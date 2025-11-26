import CountdownTimer from './components/CountdownTimer'
import Snowfall from './components/Snowfall'
import MusicPlayerWrapper from './components/MusicPlayerWrapper'
import DailyMessage from './components/DailyMessage'
import SantaSleigh from './components/SantaSleigh'
import Scene3D from './components/Scene3D'
import ModernSubtitle from './components/ModernSubtitle'

export default function Home() {
  return (
    <div className='relative min-h-screen w-full overflow-hidden'>
      {/* Modern Animated Background */}
      <div className='fixed inset-0 bg-gradient-to-br from-slate-950 via-purple-950/30 to-slate-950' />
      
      {/* Animated gradient orbs */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div 
          className='absolute top-0 -left-1/4 w-[800px] h-[800px] bg-gradient-to-br from-red-500/20 via-yellow-500/10 to-transparent rounded-full blur-3xl' 
          style={{ animation: 'float 20s ease-in-out infinite' }}
        />
        <div 
          className='absolute bottom-0 -right-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-yellow-500/20 via-red-500/10 to-transparent rounded-full blur-3xl' 
          style={{ animation: 'float-reverse 25s ease-in-out infinite' }}
        />
        <div 
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl' 
          style={{ 
            background: 'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, rgba(220, 38, 38, 0.05) 50%, transparent 100%)',
            animation: 'modern-pulse 15s ease-in-out infinite'
          }}
        />
      </div>
      
      {/* Mesh gradient overlay */}
      <div className='fixed inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(220,38,38,0.1),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,215,0,0.1),transparent_50%),radial-gradient(circle_at_40%_20%,rgba(255,215,0,0.05),transparent_50%)] pointer-events-none' />
      
      {/* 3D Background Scene */}
      <Scene3D />

      {/* Snowfall Background (2D overlay) */}
      <Snowfall />

      {/* Music Player Button - 3D with Volume Control */}
      <MusicPlayerWrapper />

      {/* Santa Sleigh Animation */}
      <SantaSleigh />

      {/* Main Content */}
      <main className='relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6 md:px-8 lg:px-12'>
        {/* Hero Section */}
        <div className='flex flex-col items-center justify-center text-center space-y-10 sm:space-y-14 md:space-y-16 fade-in-up max-w-7xl mx-auto'>
          {/* Main Title with modern styling */}
          <div className='space-y-3 sm:space-y-5 relative'>
            {/* Modern accent line */}
            <div className='absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full opacity-60' />
            
            <h1 className='modern-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl transform-gpu relative flex items-center justify-center gap-3 sm:gap-4 md:gap-6 whitespace-nowrap'>
              <span 
                className='inline-block bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent relative transition-all duration-500 hover:scale-105' 
                style={{ 
                  textShadow: '0 0 60px rgba(255, 215, 0, 0.5), 0 0 100px rgba(255, 215, 0, 0.3)',
                  letterSpacing: '-0.03em',
                  backgroundSize: '200% 100%',
                  animation: 'gradient-shift 4s ease infinite'
                }}
              >
                Christmas
              </span>
              <span 
                className='inline-block bg-gradient-to-r from-red-200 via-red-500 to-red-200 bg-clip-text text-transparent relative transition-all duration-500 hover:scale-105' 
                style={{ 
                  textShadow: '0 0 60px rgba(220, 38, 38, 0.5), 0 0 100px rgba(220, 38, 38, 0.3)',
                  letterSpacing: '-0.03em',
                  backgroundSize: '200% 100%',
                  animation: 'gradient-shift 4s ease infinite 2s'
                }}
              >
                Countdown
              </span>
            </h1>
          </div>

          {/* Subtitle - Modern Text */}
          <div className='mt-4 sm:mt-6 fade-in-up' style={{ animationDelay: '0.2s' }}>
            <ModernSubtitle />
          </div>

          {/* Countdown Timer */}
          <div className='mt-8 sm:mt-12 transform-gpu fade-in-up' style={{ animationDelay: '0.4s' }}>
            <CountdownTimer />
          </div>

          {/* Decorative Elements with modern effects */}
          <div className='flex items-center justify-center gap-6 sm:gap-8 md:gap-10 mt-8 sm:mt-12 fade-in-up' style={{ animationDelay: '0.6s' }}>
            <div
              className='text-4xl sm:text-5xl md:text-6xl transform-gpu filter drop-shadow-[0_0_25px_rgba(22,163,74,0.9)] hover:scale-125 transition-all duration-500 cursor-pointer relative group'
              style={{ animation: 'bounce 2s ease-in-out infinite' }}
            >
              <div className='absolute inset-0 blur-2xl bg-green-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full' />
              <span className='relative z-10 block'>🎄</span>
            </div>
            <div
              className='text-4xl sm:text-5xl md:text-6xl transform-gpu filter drop-shadow-[0_0_25px_rgba(255,215,0,0.9)] hover:scale-125 transition-all duration-500 cursor-pointer relative group'
              style={{ animation: 'bounce 2.5s ease-in-out infinite 0.2s' }}
            >
              <div className='absolute inset-0 blur-2xl bg-yellow-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full' />
              <span className='relative z-10 block'>⭐</span>
            </div>
            <div
              className='text-4xl sm:text-5xl md:text-6xl transform-gpu filter drop-shadow-[0_0_25px_rgba(220,38,38,0.9)] hover:scale-125 transition-all duration-500 cursor-pointer relative group'
              style={{ animation: 'bounce 2.2s ease-in-out infinite 0.4s' }}
            >
              <div className='absolute inset-0 blur-2xl bg-red-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full' />
              <span className='relative z-10 block'>🎁</span>
            </div>
          </div>
        </div>
      </main>

      {/* Daily Message */}
      <DailyMessage />
    </div>
  )
}
