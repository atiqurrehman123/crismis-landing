'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, Group } from 'three'
import * as THREE from 'three'

interface ChristmasTree3DProps {
  position: [number, number, number]
}

export default function ChristmasTree3D({ position }: ChristmasTree3DProps) {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    
    // Gentle swaying animation
    groupRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Tree trunk */}
      <mesh position={[0, -1.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 0.5, 8]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      
      {/* Tree layers */}
      {[0, 0.5, 1, 1.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} castShadow>
          <coneGeometry args={[1 - i * 0.25, 1.5 - i * 0.3, 8]} />
          <meshStandardMaterial
            color="#16a34a"
            emissive="#0d4a1f"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
      
      {/* Star on top */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <coneGeometry args={[0.2, 0.4, 5]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={1}
        />
      </mesh>
      
      {/* Ornaments on tree */}
      {[
        { pos: [-0.3, 0.5, 0.3], color: '#dc2626' },
        { pos: [0.3, 0.8, 0.2], color: '#ffd700' },
        { pos: [-0.2, 1.2, 0.25], color: '#dc2626' },
        { pos: [0.25, 1.5, 0.2], color: '#ffd700' },
      ].map((ornament, i) => (
        <mesh key={i} position={ornament.pos as [number, number, number]} castShadow>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color={ornament.color}
            emissive={ornament.color}
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

