'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Stars, Float, Sparkles } from '@react-three/drei'
import { Suspense } from 'react'
import FloatingOrnaments from './FloatingOrnaments'
import Snowflakes3D from './Snowflakes3D'
import ChristmasTree3D from './ChristmasTree3D'

export default function Scene3D() {
  return (
    <div className='fixed inset-0 z-0 pointer-events-none'>
      <Canvas
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Camera */}
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={75} />
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffd700" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#dc2626" />
          <directionalLight position={[0, 10, 5]} intensity={0.8} />
          
          {/* Stars background */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={0.5}
          />
          
          {/* Sparkles for magic effect */}
          <Sparkles
            count={100}
            scale={[50, 50, 50]}
            size={2}
            speed={0.4}
            color="#ffd700"
            opacity={0.6}
          />
          
          {/* 3D Christmas Tree */}
          <ChristmasTree3D position={[-8, -3, -5]} />
          <ChristmasTree3D position={[8, -3, -5]} />
          
          {/* Floating Ornaments */}
          <FloatingOrnaments />
          
          {/* 3D Snowflakes */}
          <Snowflakes3D />
          
          {/* Controls - disabled for background, but can be enabled for interaction */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

