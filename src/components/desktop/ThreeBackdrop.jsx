import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackdrop() {
  const canvasRef = useRef(null)

  useEffect(() => {
    let animationFrame = 0
    let renderer
    let scene
    let camera
    let orbit
    let resizeObserver

    const canvas = canvasRef.current
    try {
      if (canvas) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        scene = new THREE.Scene()
        camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
        camera.position.z = 7
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'low-power'
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setClearColor(0x000000, 0)

        orbit = new THREE.Group()
        orbit.position.set(0.65, -1.35, 0.1)
        orbit.scale.setScalar(0.5)
        scene.add(orbit)

        const globe = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.55, 2),
          new THREE.MeshBasicMaterial({
            color: 0xa9c8e2,
            wireframe: true,
            transparent: true,
            opacity: 0.16
          })
        )
        orbit.add(globe)

        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(2, 0.006, 2, 160),
          new THREE.MeshBasicMaterial({
            color: 0xb5cbe0,
            transparent: true,
            opacity: 0.16
          })
        )
        ring.rotation.set(0.9, 0.22, -0.3)
        orbit.add(ring)

        const count = 220
        const positions = new Float32Array(count * 3)
        const goldenAngle = Math.PI * (3 - Math.sqrt(5))
        for (let index = 0; index < count; index += 1) {
          const y = 1 - (index / (count - 1)) * 2
          const radius = Math.sqrt(1 - y * y)
          const angle = goldenAngle * index
          positions[index * 3] = Math.cos(angle) * radius * 1.58
          positions[index * 3 + 1] = y * 1.58
          positions[index * 3 + 2] = Math.sin(angle) * radius * 1.58
        }

        const pointsGeometry = new THREE.BufferGeometry()
        pointsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
        const points = new THREE.Points(
          pointsGeometry,
          new THREE.PointsMaterial({
            color: 0xc5d9ea,
            size: 0.022,
            transparent: true,
            opacity: 0.52,
            sizeAttenuation: true
          })
        )
        orbit.add(points)

        const resize = () => {
          const { clientWidth, clientHeight } = canvas.parentElement
          if (!clientWidth || !clientHeight) return
          const isMobile = clientWidth < 640
          camera.aspect = clientWidth / clientHeight
          camera.position.x = isMobile
            ? 0
            : -(2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect) * 0.25
          orbit.position.set(isMobile ? -0.25 : 0.65, isMobile ? 0.7 : -1.35, 0.1)
          orbit.scale.setScalar(isMobile ? 0.22 : 0.5)
          camera.updateProjectionMatrix()
          renderer.setSize(clientWidth, clientHeight, false)
          renderer.render(scene, camera)
        }

        resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(canvas.parentElement)
        resize()

        const animate = () => {
          orbit.rotation.y += 0.0015
          orbit.rotation.x = Math.sin(performance.now() * 0.00025) * 0.05
          renderer.render(scene, camera)
          animationFrame = window.requestAnimationFrame(animate)
        }

        if (!reducedMotion) animationFrame = window.requestAnimationFrame(animate)
      }
    } catch (error) {
      console.error('Unable to initialize the Three.js desktop visual.', error)
    }

    return () => {
      window.cancelAnimationFrame(animationFrame)
      resizeObserver?.disconnect()
      if (scene) {
        scene.traverse((object) => {
          object.geometry?.dispose()
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose())
          else object.material?.dispose()
        })
      }
      renderer?.dispose()
    }
  }, [])

  return (
    <div className="three-backdrop pointer-events-none absolute inset-0 block overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute right-[5%] top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full bg-[#82b8e3]/[0.06] blur-3xl sm:block sm:h-80 sm:w-80 lg:right-[9%] lg:h-[26rem] lg:w-[26rem]" />
    </div>
  )
}
