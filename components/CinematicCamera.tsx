'use client'

import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'

export function CinematicCamera() {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((state) => {
    const t = state.clock.elapsedTime

    camera.position.x = Math.sin(t * 0.15) * 0.4
    camera.position.y = Math.sin(t * 0.12) * 0.25 + 0.1
    camera.position.z = 8 + Math.sin(t * 0.08) * 0.3

    target.current.set(0, -0.3, 0)
    camera.lookAt(target.current)
  })

  return null
}