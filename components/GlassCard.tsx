'use client'

import { useRef, useState } from 'react'
import { UseCanvas, ScrollScene, styles } from '@14islands/r3f-scroll-rig'
import { MeshTransmissionMaterial, Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GlassCardProps {
  number: string
  title: string
  description: string
  accent: string
}

function InteractiveGlassMesh({ 
  scale, 
  scrollState, 
  isHovered 
}: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<any>(null)

  useFrame(() => {
    if (!meshRef.current || !materialRef.current) return

    const targetScale = isHovered ? 1.06 : 1
    meshRef.current.scale.lerp(
      new THREE.Vector3(scale[0] * targetScale, scale[1] * targetScale, scale[2]),
      0.12
    )

    materialRef.current.chromaticAberration = THREE.MathUtils.lerp(
      materialRef.current.chromaticAberration,
      isHovered ? 0.055 : 0.028,
      0.1
    )
  })

  return (
    <Float
      speed={1.3}
      rotationIntensity={isHovered ? 0.25 : 0.12}
      floatIntensity={isHovered ? 0.35 : 0.22}
      position={[0, (scrollState.progress - 0.5) * -0.25, 0]}
    >
      <mesh ref={meshRef} scale={scale}>
        <boxGeometry args={[1, 1, 0.09]} />
        <MeshTransmissionMaterial
          ref={materialRef}
          transmission={0.93}
          thickness={1.5}
          roughness={0.06}
          ior={1.5}
          chromaticAberration={0.028}
          anisotropicBlur={0.35}
          color="#ffffff"
          backside
          samples={6}
        />
      </mesh>
    </Float>
  )
}

export function GlassCard({ number, title, description, accent }: GlassCardProps) {
  const el = useRef<HTMLDivElement>(null!)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <>
      <div
        ref={el}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`${styles.hiddenWhenSmooth} relative w-full max-w-[300px] aspect-[3/4] rounded-[28px] glass-border bg-white/[0.04] backdrop-blur-2xl p-8 flex flex-col justify-between transition-all duration-500 cursor-pointer group`}
        style={{
          borderColor: isHovered ? accent + '90' : 'rgba(255,255,255,0.18)',
          boxShadow: isHovered 
            ? `0 30px 60px -15px ${accent}40, 0 0 40px ${accent}20` 
            : '0 25px 50px -12px rgba(0,0,0,0.55)',
        }}
      >
        <div>
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold mb-6 border transition-all duration-500"
            style={{ 
              color: accent, 
              borderColor: accent + '70',
              background: isHovered ? accent + '30' : accent + '18',
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            }}
          >
            {number}
          </div>
          <h3 className="text-xl font-bold tracking-tight mb-3 group-hover:translate-x-1 transition-transform duration-500">
            {title}
          </h3>
          <p className="text-[15px] text-white/55 leading-relaxed">
            {description}
          </p>
        </div>

        <span 
          className="text-sm font-semibold tracking-wide transition-all duration-500"
          style={{ color: accent, transform: isHovered ? 'translateX(6px)' : 'none' }}
        >
          Explore →
        </span>
      </div>

      <UseCanvas>
        <ScrollScene track={el}>
          {(props) => (
            <InteractiveGlassMesh 
              {...props} 
              isHovered={isHovered} 
            />
          )}
        </ScrollScene>
      </UseCanvas>
    </>
  )
}