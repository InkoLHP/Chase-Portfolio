import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, useGLTF } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { Box3, MeshBasicMaterial, MeshStandardMaterial, Vector3 } from 'three'
import type { Group, Mesh } from 'three'
import './ModelViewer.css'

type ModelViewerProps = {
  url: string
  className?: string
  cameraPosition?: [number, number, number]
  rotationSpeed?: number
  ariaLabel?: string
  onModelLoaded?: () => void
  environment?: boolean
}

function CarModel({ url, autoRotate, rotationSpeed, onModelLoaded }: { url: string; autoRotate: boolean; rotationSpeed: number; onModelLoaded?: () => void }) {
  const group = useRef<Group>(null)
  const { scene } = useGLTF(url)
  useEffect(() => {
    if (url.includes('ford-mustang-gt3')) {
      scene.traverse((object) => {
        const mesh = object as Mesh
        if (!mesh.isMesh) return
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
        if (materials.some((material) => material.transparent)) return
        const bodyLivery = materials.find((material) => material.name === 'mat_607') as MeshStandardMaterial | undefined
        if (bodyLivery) {
          const map = bodyLivery.map?.clone() ?? null
          if (map) {
            map.channel = 1
            map.needsUpdate = true
          }
          mesh.material = new MeshBasicMaterial({ map, color: '#ffffff', toneMapped: false, side: bodyLivery.side })
          return
        }
        mesh.geometry.computeBoundingBox()
        const size = mesh.geometry.boundingBox?.getSize(new Vector3())
        if (!size || size.x <= 1.8 || size.y <= 4 || size.z <= 1) return
        // The model layers pale shells over its yellow/black body texture.
        // Keep the livery mesh above and recolor only the remaining large body shells.
        mesh.material = new MeshStandardMaterial({ color: '#ffc400', metalness: 0.22, roughness: 0.46 })
      })
    }
    onModelLoaded?.()
  }, [scene, onModelLoaded])
  const fit = useMemo(() => {
    scene.updateMatrixWorld(true)
    const bounds = new Box3().setFromObject(scene)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3())
    const scale = 6 / Math.max(size.x, size.y, size.z, 0.001)
    return {
      scale,
      position: [-center.x * scale, -center.y * scale, -center.z * scale] as [number, number, number],
      floor: (bounds.min.y - center.y) * scale,
    }
  }, [scene])
  useFrame((state, delta) => {
    if (!autoRotate || !group.current) return
    if (url.includes('ford-mustang-gt3')) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * rotationSpeed * 5) * 0.24
      return
    }
    group.current.rotation.y += delta * rotationSpeed
  })
  return (
    <group ref={group}>
      <group scale={fit.scale} position={fit.position}><primitive object={scene} /></group>
      <ContactShadows position={[0, fit.floor - 0.035, 0]} opacity={0.58} scale={9} blur={2.4} far={2.6} color="#034C8C" />
    </group>
  )
}

function ModelViewer({ url, className = '', cameraPosition = [3.2, 1.9, 4.5], rotationSpeed = 0.12, ariaLabel = 'Modelo 3D de carro. Arraste para girar.', onModelLoaded, environment = true }: ModelViewerProps) {
  const reduceMotion = useReducedMotion()
  const container = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = container.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { rootMargin: '180px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={container} className={`model-viewer ${className}`} role="group" aria-label={ariaLabel}>
      {inView && <Canvas camera={{ position: cameraPosition, fov: 35 }} dpr={[1, 1.25]} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} color="#d8eaff" />
          <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#4A79D9" />
          <Suspense fallback={null}>
          {environment && <Environment preset="city" />}
            <CarModel url={url} autoRotate={!reduceMotion} rotationSpeed={rotationSpeed} onModelLoaded={onModelLoaded} />
          </Suspense>
          <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI * 0.43} maxPolarAngle={Math.PI * 0.43} />
        </Canvas>}
    </div>
  )
}

export default ModelViewer
