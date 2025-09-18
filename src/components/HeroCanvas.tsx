'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface HeroCanvasProps {
  brief?: boolean
}

export function HeroCanvas({ brief = false }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const animationIdRef = useRef<number | null>(null)
  const [isWebGLSupported, setIsWebGLSupported] = useState(true)

  useEffect(() => {
    if (!canvasRef.current) return

    // Check WebGL support
    const gl = canvasRef.current.getContext("webgl2") || canvasRef.current.getContext("webgl")
    if (!gl) {
      setIsWebGLSupported(false)
      return
    }

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    sceneRef.current = scene
    rendererRef.current = renderer
    cameraRef.current = camera

    // Particles
    const particleCount = window.innerWidth < 768 ? 50 : 150
    const particles = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20
      positions[i + 1] = (Math.random() - 0.5) * 20
      positions[i + 2] = (Math.random() - 0.5) * 20

      velocities[i] = (Math.random() - 0.5) * 0.02
      velocities[i + 1] = (Math.random() - 0.5) * 0.02
      velocities[i + 2] = (Math.random() - 0.5) * 0.02
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particles.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3))

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00c2ff,
      size: 2,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    })

    const particleSystem = new THREE.Points(particles, particleMaterial)
    scene.add(particleSystem)

    // Grid
    const gridGeometry = new THREE.PlaneGeometry(40, 40, 20, 20)
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x6a0dad,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    })
    const grid = new THREE.Mesh(gridGeometry, gridMaterial)
    grid.rotation.x = -Math.PI / 2
    grid.position.y = -5
    scene.add(grid)

    // Ribbons (simplified as lines)
    const ribbonGeometry = new THREE.BufferGeometry()
    const ribbonPoints: THREE.Vector3[] = []
    for (let i = 0; i < 100; i++) {
      const t = i / 100
      ribbonPoints.push(new THREE.Vector3(
        Math.sin(t * Math.PI * 4) * 3,
        Math.cos(t * Math.PI * 2) * 2,
        t * 10 - 5
      ))
    }
    ribbonGeometry.setFromPoints(ribbonPoints)
    
    const ribbonMaterial = new THREE.LineBasicMaterial({
      color: 0xff2e93,
      transparent: true,
      opacity: 0.5,
    })
    const ribbon = new THREE.Line(ribbonGeometry, ribbonMaterial)
    scene.add(ribbon)

    camera.position.z = 5

    // Animation timeline
    const timeline = [
      { t: 0.0, action: 'fadeIn' },
      { t: 0.4, action: 'spawnRibbons' },
      { t: 1.7, action: 'showGrid' },
      { t: 2.7, action: 'cameraDolly' },
      { t: 4.2, action: 'settleIdle' },
    ]

    let startTime = Date.now()
    let currentPhase = 0

    // Animation loop
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000
      
      if (brief && elapsed > 1.5) {
        // Abbreviated animation for repeat visits
        particleMaterial.opacity = 0.3
        gridMaterial.opacity = 0.06
        ribbonMaterial.opacity = 0.25
      } else {
        // Full animation sequence
        if (elapsed < 0.4) {
          // Boot phase
          const progress = elapsed / 0.4
          particleMaterial.opacity = progress * 0.6
        } else if (elapsed < 1.7) {
          // Birth of energy
          const progress = (elapsed - 0.4) / 1.3
          ribbonMaterial.opacity = progress * 0.5
        } else if (elapsed < 2.7) {
          // System online
          const progress = (elapsed - 1.7) / 1.0
          gridMaterial.opacity = progress * 0.1
        } else if (elapsed < 4.2) {
          // Futuristic reveal
          const progress = (elapsed - 2.7) / 1.5
          camera.position.z = 5 - progress * 0.4
        } else {
          // Settle to idle
          particleMaterial.opacity = 0.3
          gridMaterial.opacity = 0.06
          ribbonMaterial.opacity = 0.25
        }
      }

      // Animate particles
      const positions = particleSystem.geometry.attributes.position.array as Float32Array
      const velocities = particleSystem.geometry.attributes.velocity.array as Float32Array

      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += velocities[i]
        positions[i + 1] += velocities[i + 1]
        positions[i + 2] += velocities[i + 2]

        // Wrap around
        if (positions[i] > 10) positions[i] = -10
        if (positions[i] < -10) positions[i] = 10
        if (positions[i + 1] > 10) positions[i + 1] = -10
        if (positions[i + 1] < -10) positions[i + 1] = 10
        if (positions[i + 2] > 10) positions[i + 2] = -10
        if (positions[i + 2] < -10) positions[i + 2] = 10
      }

      particleSystem.geometry.attributes.position.needsUpdate = true

      // Rotate ribbon
      ribbon.rotation.y += 0.005
      ribbon.rotation.x += 0.002

      // Rotate grid
      grid.rotation.z += 0.001

      renderer.render(scene, camera)
      animationIdRef.current = requestAnimationFrame(animate)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      if (!camera || !renderer) return
      
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      if (renderer) {
        renderer.dispose()
      }
    }
  }, [brief])

  if (!isWebGLSupported) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-neon/20 animate-pulse" />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
