'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import { Mesh } from 'three'

export default function Title3D() {
  const groupRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    
    // Gentle floating animation
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.1
  })

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} position={[0, 2, 0]}>
        {/* 3D Text effect using multiple layers */}
        <Text
          position={[0, 0.1, 0]}
          fontSize={1.5}
          color="#ffd700"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#dc2626"
        >
          CHRISTMAS
        </Text>
        <Text
          position={[0, -1, 0]}
          fontSize={1.2}
          color="#dc2626"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#ffd700"
        >
          COUNTDOWN
        </Text>
      </group>
    </Float>
  )
}

