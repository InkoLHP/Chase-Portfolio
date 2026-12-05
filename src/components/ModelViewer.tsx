import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, useGLTF } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { Box3, Vector3 } from 'three'
import type { Group } from 'three'
import './ModelViewer.css'

type ModelViewerProps = {
  url: string
  className?: string
}

function CarModel({ url, autoRotate }: { url: string; autoRotate: boolean }) {
  const group = useRef<Group>(null)
  const { scene } = useGLTF(url)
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
  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += delta * 0.12
  })
  return (
    <group ref={group}>
      <group scale={fit.scale} position={fit.position}><primitive object={scene} /></group>
      <ContactShadows position={[0, fit.floor - 0.035, 0]} opacity={0.58} scale={9} blur={2.4} far={2.6} color="#034C8C" />
    </group>
  )
}

function ModelViewer({ url, className = '' }: ModelViewerProps) {
  const reduceMotion = useReducedMotion()
  const container = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = container.current
    if (!element || inView) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, { rootMargin: '180px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [inView])
  return (
    <div ref={container} className={`model-viewer ${className}`} role="group" aria-label="Modelo 3D do Nissan Skyline GT-R R34. Arraste para girar.">
      {inView && <Canvas camera={{ position: [3.2, 1.9, 4.5], fov: 35 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} color="#d8eaff" />
          <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#4A79D9" />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <CarModel url={url} autoRotate={!reduceMotion} />
          </Suspense>
          <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI * 0.43} maxPolarAngle={Math.PI * 0.43} />
        </Canvas>}
    </div>
  )
}

export default ModelViewer
