import React, { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

function SwastikModel({ autoRotate, isInteracting }) {
  const group = useRef()
  const { scene } = useGLTF('/Swastik.glb')
  const { gl } = useThree()
  const model = useMemo(() => {
    const clone = scene.clone(true)
    const bounds = new THREE.Box3().setFromObject(clone)
    const center = bounds.getCenter(new THREE.Vector3())
    const size = bounds.getSize(new THREE.Vector3())
    const scale = size.y > 0 ? 1.65 / size.y : 1

    clone.scale.setScalar(scale)
    clone.position.copy(center).multiplyScalar(-scale)
    clone.traverse((child) => {
      if (child.isMesh) {
        child.material = Array.isArray(child.material)
          ? child.material.map((material) => material.clone())
          : child.material.clone()
      }
    })

    return clone
  }, [scene])

  useEffect(() => {
    model.traverse((child) => {
      if (!child.isMesh) return
      child.castShadow = true
      child.receiveShadow = true
      if (!child.material) return

      child.material.color = new THREE.Color('#ffffff')
      if (child.material.map) {
        child.material.map.anisotropy = gl.capabilities.getMaxAnisotropy()
        child.material.map.minFilter = THREE.LinearMipmapLinearFilter
        child.material.map.magFilter = THREE.LinearFilter
        child.material.map.generateMipmaps = true
        child.material.map.needsUpdate = true
      }
      child.material.envMapIntensity = 1
      child.material.metalness = 0
      child.material.toneMapped = true
      child.material.needsUpdate = true
    })
  }, [gl, model])

  useFrame((state, delta) => {
    if (!group.current) return
    const time = state.clock.elapsedTime
    const targetRotation = autoRotate && !isInteracting.current
      ? Math.PI + Math.sin(time * 0.24) * 0.08
      : group.current.rotation.y

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetRotation,
      1.4,
      delta
    )
    group.current.rotation.x = Math.sin(time * 0.3) * 0.025
    group.current.position.y = -0.2 + Math.sin(time * 0.7) * 0.055
    group.current.scale.setScalar(1 + Math.sin(time * 0.65) * 0.008)
  })

  return (
    <group ref={group} position={[0, -0.2, 0]} rotation={[0, Math.PI, 0]}>
      <primitive object={model} />
    </group>
  )
}

export default function InteractiveModel({ className = '' }) {
  const isInteracting = useRef(false)

  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(229,174,115,0.16), rgba(126,156,216,0.06) 45%, transparent 72%)'
        }}
      />
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0.12, 4.5], fov: 32 }}
        className="block h-full w-full"
        style={{ cursor: 'grab', background: 'transparent' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1
        }}
      >
        <hemisphereLight color="#fff4df" groundColor="#394866" intensity={1.2} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 4]} intensity={2.4} color="#fff1df" castShadow />
        <directionalLight position={[-4, 1, 3]} intensity={0.8} color="#a7c8ff" />
        <directionalLight position={[-2, 4, -3]} intensity={1.1} color="#e5ae73" />
        <Suspense fallback={null}>
          <SwastikModel autoRotate isInteracting={isInteracting} />
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          onStart={() => { isInteracting.current = true }}
          onEnd={() => { isInteracting.current = false }}
          minAzimuthAngle={-0.14}
          maxAzimuthAngle={0.14}
          minDistance={3.2}
          maxDistance={7}
          minPolarAngle={Math.PI * 0.38}
          maxPolarAngle={Math.PI * 0.62}
          rotateSpeed={0.55}
          zoomSpeed={0.7}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-3 rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.18em] text-white/55 backdrop-blur-md sm:text-[9px]">
        Drag to rotate
      </div>
    </div>
  )
}

useGLTF.preload('/Swastik.glb')
