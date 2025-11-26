'use client'

import { useState, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { Mesh } from 'three'
import VolumeControl from './VolumeControl'

function MusicButton3D({ isPlaying, onClick }: { isPlaying: boolean; onClick: () => void }) {
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<any>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    
    // Pulsing animation when playing
    if (isPlaying) {
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 3) * 0.1
      meshRef.current.scale.set(scale, scale, scale)
    } else {
      meshRef.current.scale.set(1, 1, 1)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation()
            onClick()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            if (document.body) {
              document.body.style.cursor = 'pointer'
            }
          }}
          onPointerOut={() => {
            if (document.body) {
              document.body.style.cursor = 'default'
            }
          }}
        >
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial
            color={isPlaying ? '#dc2626' : '#ffd700'}
            emissive={isPlaying ? '#dc2626' : '#ffd700'}
            emissiveIntensity={0.5}
            distort={0.3}
            speed={2}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        
        {/* Play/Pause icon as 3D element */}
        {isPlaying ? (
          <group position={[0, 0, 0.6]}>
            <mesh position={[-0.1, 0, 0]}>
              <boxGeometry args={[0.08, 0.25, 0.05]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[0.1, 0, 0]}>
              <boxGeometry args={[0.08, 0.25, 0.05]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
            </mesh>
          </group>
        ) : (
          <mesh position={[0.05, 0, 0.6]} rotation={[0, 0, -Math.PI / 6]}>
            <coneGeometry args={[0.2, 0.3, 3]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
          </mesh>
        )}
      </group>
    </Float>
  )
}

export default function MusicPlayerWrapper() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasUserInteracted, setHasUserInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const volumeIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const targetVolumeRef = useRef(0.5)
  const hasTriedAutoPlayRef = useRef(false)

  // Volume fade function
  const fadeVolume = (targetVolume: number, duration: number = 1000) => {
    if (!audioRef.current) return

    const startVolume = audioRef.current.volume
    const volumeDifference = targetVolume - startVolume
    const steps = 30
    const stepTime = duration / steps
    const volumeStep = volumeDifference / steps

    let currentStep = 0

    if (volumeIntervalRef.current) {
      clearInterval(volumeIntervalRef.current)
    }

    volumeIntervalRef.current = setInterval(() => {
      if (!audioRef.current) {
        if (volumeIntervalRef.current) {
          clearInterval(volumeIntervalRef.current)
        }
        return
      }

      currentStep++
      const newVolume = Math.max(0, Math.min(1, startVolume + volumeStep * currentStep))
      audioRef.current.volume = newVolume

      if (currentStep >= steps) {
        audioRef.current.volume = targetVolume
        if (volumeIntervalRef.current) {
          clearInterval(volumeIntervalRef.current)
          volumeIntervalRef.current = null
        }
      }
    }, stepTime)
  }

  useEffect(() => {
    audioRef.current = new Audio()
    audioRef.current.src = '/jingle-bells.mp3'
    audioRef.current.loop = true
    audioRef.current.volume = 0
    targetVolumeRef.current = 0.5

    audioRef.current.addEventListener('error', () => {
      console.log(
        'Audio file not found. Please add jingle-bells.mp3 to the public folder.'
      )
    })

    // Try to auto-play on page load
    const tryAutoPlay = async () => {
      if (!audioRef.current || hasTriedAutoPlayRef.current) return

      try {
        // Set volume to 0 first
        audioRef.current.volume = 0
        await audioRef.current.play()
        
        // Fade in volume
        setIsPlaying(true)
        fadeVolume(0.5, 2000) // Fade in over 2 seconds
        setHasUserInteracted(true)
        hasTriedAutoPlayRef.current = true
      } catch (error) {
        // Autoplay blocked - user interaction required
        console.log('Autoplay blocked, waiting for user interaction')
      }
    }

    // Small delay to ensure page is loaded
    const timer = setTimeout(() => {
      tryAutoPlay()
    }, 500)

    // Also try on user interaction if autoplay was blocked
    const handleUserInteraction = () => {
      if (!hasTriedAutoPlayRef.current && audioRef.current) {
        tryAutoPlay()
      }
    }

    window.addEventListener('click', handleUserInteraction, { once: true })
    window.addEventListener('touchstart', handleUserInteraction, { once: true })

    return () => {
      if (volumeIntervalRef.current) {
        clearInterval(volumeIntervalRef.current)
      }
      window.removeEventListener('click', handleUserInteraction)
      window.removeEventListener('touchstart', handleUserInteraction)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      clearTimeout(timer)
    }
  }, [])

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (!hasUserInteracted) {
      setHasUserInteracted(true)
    }

    if (isPlaying) {
      // Fade out then pause
      fadeVolume(0, 1000)
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.pause()
        }
        setIsPlaying(false)
      }, 1000)
    } else {
      // Fade in and play
      audioRef.current.volume = 0
      audioRef.current.play().catch((error) => {
        console.log('Could not play audio:', error)
        setIsPlaying(false)
      })
      setIsPlaying(true)
      fadeVolume(targetVolumeRef.current, 1500) // Fade in over 1.5 seconds
    }
  }

  return (
    <>
      {/* Music Player Button */}
      <div className='fixed top-4 right-4 sm:top-6 sm:right-6 z-50 w-16 h-16 sm:w-20 sm:h-20'>
        <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <MusicButton3D isPlaying={isPlaying} onClick={toggleMusic} />
        </Canvas>
      </div>

      {/* Volume Control */}
      <VolumeControl audioRef={audioRef} isPlaying={isPlaying} />
    </>
  )
}

