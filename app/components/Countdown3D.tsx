'use client'

import { useState, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import { Mesh } from 'three'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

interface TimeUnit3DProps {
  label: string
  value: number
  position: [number, number, number]
}

function TimeUnit3D({ label, value, position }: TimeUnit3DProps) {
  const meshRef = useRef<Mesh>(null)
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    setDisplayValue(value)
  }, [value])

  useFrame((state) => {
    if (!meshRef.current) return
    
    // Gentle rotation and floating
    meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
    meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.1
  })

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0')
  }

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={meshRef} position={position}>
        {/* 3D Box */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.8, 0.3]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#dc2626"
            emissiveIntensity={0.3}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        
        {/* Number Text */}
        <Text
          position={[0, 0.2, 0.2]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {formatNumber(displayValue)}
        </Text>
        
        {/* Label */}
        <Text
          position={[0, -1, 0.2]}
          fontSize={0.2}
          color="#ffd700"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      </group>
    </Float>
  )
}

export default function Countdown3D() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      const now = new Date()
      const currentYear = now.getFullYear()
      let christmas = new Date(currentYear, 11, 25)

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
      setTimeLeft(calculateTimeLeft())
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <group>
      <TimeUnit3D
        label="DAYS"
        value={timeLeft.days}
        position={[-3, 0, 0]}
      />
      <TimeUnit3D
        label="HOURS"
        value={timeLeft.hours}
        position={[-1, 0, 0]}
      />
      <TimeUnit3D
        label="MINUTES"
        value={timeLeft.minutes}
        position={[1, 0, 0]}
      />
      <TimeUnit3D
        label="SECONDS"
        value={timeLeft.seconds}
        position={[3, 0, 0]}
      />
    </group>
  )
}

