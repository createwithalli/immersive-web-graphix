'use client'

import { GlobalCanvas, SmoothScrollbar } from '@14islands/r3f-scroll-rig'
import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import { CinematicCamera } from '@/components/CinematicCamera'
import '@14islands/r3f-scroll-rig/css'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#03050c] text-white antialiased">
        <GlobalCanvas
          style={{ pointerEvents: 'none' }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          camera={{ fov: 42, near: 0.1, far: 120 }}
        >
          <CinematicCamera />
          <ambientLight intensity={0.3} />
          <directionalLight position={[6, 9, 4]} intensity={1.15} />
          <Environment preset="city" />

          <EffectComposer multisampling={4}>
            <Bloom intensity={0.85} luminanceThreshold={0.75} mipmapBlur />
            <Vignette offset={0.28} darkness={0.55} />
            <Noise opacity={0.025} />
          </EffectComposer>
        </GlobalCanvas>

        <SmoothScrollbar />
        {children}
      </body>
    </html>
  )
}