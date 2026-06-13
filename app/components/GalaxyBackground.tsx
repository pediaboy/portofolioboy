'use client'
import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useScrollProgress } from '../hooks/useScrollProgress'

function GalaxyParticles({ scrollProgress }: { scrollProgress: number }) {
  const points = useRef<THREE.Points>(null!)
  const { camera } = useThree()

  const { positions, colors } = useMemo(() => {
    const count = 8000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const arms = 3
    const armAngle = (2 * Math.PI) / arms

    for (let i = 0; i < count; i++) {
      const arm = i % arms
      const t = Math.random()
      const radius = 0.3 + t * 8
      const spin = t * 4.5
      const angle = arm * armAngle + spin + (Math.random() - 0.5) * 0.5

      const scatter = Math.pow(Math.random(), 2) * (radius * 0.25)
      const x = Math.cos(angle) * radius + (Math.random() - 0.5) * scatter
      const y = (Math.random() - 0.5) * (radius * 0.08) + (Math.random() - 0.5) * 0.15
      const z = Math.sin(angle) * radius + (Math.random() - 0.5) * scatter

      positions[i * 3]     = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      // Blue-white color gradient based on radius
      const distFactor = 1 - t
      const r = 0.05 + distFactor * 0.2
      const g = 0.15 + distFactor * 0.4
      const b = 0.6 + distFactor * 0.4

      colors[i * 3]     = r
      colors[i * 3 + 1] = g
      colors[i * 3 + 2] = b
    }

    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (!points.current) return

    const time = state.clock.getElapsedTime()

    // Rotate galaxy
    points.current.rotation.y = time * 0.04 + scrollProgress * 2.2
    points.current.rotation.z = time * 0.01 + scrollProgress * 0.3
    points.current.rotation.x = 0.18 + scrollProgress * 0.35

    // Camera drift based on scroll
    camera.position.y = 1.5 - scrollProgress * 3.5
    camera.position.z = 9 - scrollProgress * 2.5
    camera.lookAt(0, scrollProgress * -0.5, 0)

    // Pulse size slightly
    const mat = points.current.material as THREE.PointsMaterial
    mat.size = 0.022 + Math.sin(time * 0.6) * 0.003
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        vertexColors
        transparent
        opacity={0.88}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function NebulaCloud({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()
    meshRef.current.rotation.y = time * 0.015
    meshRef.current.rotation.x = scrollProgress * 0.2
    const mat = meshRef.current.material as THREE.MeshBasicMaterial
    mat.opacity = 0.04 + Math.sin(time * 0.3) * 0.015
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[3.5, 32, 32]} />
      <meshBasicMaterial
        color={new THREE.Color(0.05, 0.15, 0.6)}
        transparent
        opacity={0.04}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

function Scene() {
  const { progress } = useScrollProgress()
  return (
    <>
      <GalaxyParticles scrollProgress={progress} />
      <NebulaCloud scrollProgress={progress} />
    </>
  )
}

export default function GalaxyBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 1.5, 9], fov: 68 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
