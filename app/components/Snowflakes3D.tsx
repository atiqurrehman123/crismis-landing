'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { InstancedMesh } from 'three'
import * as THREE from 'three'

export default function Snowflakes3D() {
  const meshRef = useRef<InstancedMesh>(null)
  const count = 200

  // Pre-calculate initial positions
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = Math.random() * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const matrix = new THREE.Matrix4()
      const x = positions[i * 3]
      const y = (positions[i * 3 + 1] - time * 0.5) % 10
      const z = positions[i * 3 + 2]
      
      const scale = 0.05 + Math.sin(time + i) * 0.02
      
      matrix.compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, time + i, 0)),
        new THREE.Vector3(scale, scale, scale)
      )
      
      meshRef.current.setMatrixAt(i, matrix)
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[0.1, 0]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#ffffff"
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </instancedMesh>
  )
}

