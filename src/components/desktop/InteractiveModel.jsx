import React, { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Center, OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

function SwastikModel({ autoRotate }) {
  const group = useRef()
  const { scene } = useGLTF('/Swastik.glb')
  const { camera } = useThree()
  const model = useMemo(() => scene.clone(true), [scene])

  useEffect(() => {
    model.traverse((child) => {
      if (!child.isMesh) return
      child.castShadow = true
      child.receiveShadow = true
      if (child.material) {
        child.material.color = new THREE.Color('#ffffff')
        child.material.emissive = new THREE.Color('#4a413a')
        child.material.emissiveIntensity = 0.12
        child.material.envMapIntensity = 1.35
        child.material.roughness = Math.min(child.material.roughness || 1, 0.82)
        child.material.metalness = 0
        child.material.toneMapped = true
        child.material.needsUpdate = true
      }
    })

    const box = new THREE.Box3().setFromObject(model)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    model.position.sub(center)

    const maxSize = Math.max(size.x, size.y, size.z)
    if (maxSize > 0) {
      const scale = 3.85 / maxSize
      model.scale.setScalar(scale)
    }

    camera.near = 0.01
    camera.far = 100
    camera.updateProjectionMatrix()
  }, [camera, model])

  useFrame((state) => {
    if (!group.current || !autoRotate) return
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      Math.sin(state.clock.elapsedTime * 0.35) * 0.12,
      0.025
    )
  })

  return (
    <group ref={group} position={[0, -0.12, 0]}>
      <Center>
        <primitive object={model} />
      </Center>
    </group>
  )
}

function ModelFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshStandardMaterial color="#9e7e64" wireframe />
    </mesh>
  )
}

export default function InteractiveModel({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0.12, 4.05], fov: 30 }}
        style={{ width: '100%', height: '100%', cursor: 'grab' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.28
        }}
      >
        <hemisphereLight
          color="#fff4df"
          groundColor="#394866"
          intensity={2.1}
        />
        <ambientLight intensity={1.8} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={3.8}
          color="#fff1df"
          castShadow
        />
        <directionalLight
          position={[-4, 1, 3]}
          intensity={1.1}
          color="#a7c8ff"
        />
        <Suspense fallback={<ModelFallback />}>
          <SwastikModel autoRotate />
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minDistance={3.2}
          maxDistance={7}
          minPolarAngle={Math.PI * 0.28}
          maxPolarAngle={Math.PI * 0.72}
          rotateSpeed={0.55}
          zoomSpeed={0.7}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.18em] text-white/55 backdrop-blur-md sm:text-[9px]">
        Drag to rotate
      </div>
    </div>
  )
}

useGLTF.preload('/Swastik.glb')
