'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import * as THREE from 'three'

interface OrnamentProps {
  position: [number, number, number]
  color: string
  speed: number
}

function Ornament({ position, color, speed }: OrnamentProps) {
  const meshRef = useRef<Mesh>(null)
  const timeRef = useRef(0)

  useFrame((state) => {
    if (!meshRef.current) return
    
    timeRef.current += 0.01 * speed
    
    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(timeRef.current) * 0.5
    meshRef.current.rotation.x = timeRef.current * 0.5
    meshRef.current.rotation.y = timeRef.current * 0.8
    meshRef.current.rotation.z = timeRef.current * 0.3
  })

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <icosahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

export default function FloatingOrnaments() {
  const ornaments = [
    { position: [-4, 2, -3] as [number, number, number], color: '#dc2626', speed: 1 },
    { position: [4, 3, -3] as [number, number, number], color: '#ffd700', speed: 1.2 },
    { position: [-2, 4, -4] as [number, number, number], color: '#16a34a', speed: 0.8 },
    { position: [2, 1, -2] as [number, number, number], color: '#dc2626', speed: 1.1 },
    { position: [-6, 2, -5] as [number, number, number], color: '#ffd700', speed: 0.9 },
    { position: [6, 4, -4] as [number, number, number], color: '#16a34a', speed: 1.3 },
    { position: [0, 5, -3] as [number, number, number], color: '#dc2626', speed: 1 },
    { position: [-3, 0, -2] as [number, number, number], color: '#ffd700', speed: 1.1 },
    { position: [3, 2, -4] as [number, number, number], color: '#16a34a', speed: 0.7 },
  ]

  return (
    <>
      {ornaments.map((ornament, index) => (
        <Ornament
          key={index}
          position={ornament.position}
          color={ornament.color}
          speed={ornament.speed}
        />
      ))}
    </>
  )
}

