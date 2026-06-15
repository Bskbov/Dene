import { useRef, useCallback } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Balkon from './Balkon'
import Esya from './Esya'

function DragHandler({ esyalar, setEsyalar, seciliId, balkonW, balkonD }) {
  const { camera, gl, scene } = useThree()
  const dragRef = useRef({ active: false, id: null, plane: null, offset: null })

  const zemin = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0))
  const raycaster = useRef(new THREE.Raycaster())
  const mouse = useRef(new THREE.Vector2())

  const onPointerDown = useCallback((e) => {
    if (!seciliId) return
    const secili = esyalar.find(es => es.id === seciliId)
    if (!secili) return

    mouse.current.set(
      (e.clientX / gl.domElement.clientWidth) * 2 - 1,
      -(e.clientY / gl.domElement.clientHeight) * 2 + 1
    )
    raycaster.current.setFromCamera(mouse.current, camera)

    const target = new THREE.Vector3()
    raycaster.current.ray.intersectPlane(zemin.current, target)

    if (target) {
      dragRef.current = {
        active: true,
        id: seciliId,
        offset: new THREE.Vector3(
          target.x - secili.position[0],
          0,
          target.z - secili.position[2]
        )
      }
      gl.domElement.style.cursor = 'grabbing'
    }
  }, [seciliId, esyalar, camera, gl])

  const onPointerMove = useCallback((e) => {
    if (!dragRef.current.active) return

    mouse.current.set(
      (e.clientX / gl.domElement.clientWidth) * 2 - 1,
      -(e.clientY / gl.domElement.clientHeight) * 2 + 1
    )
    raycaster.current.setFromCamera(mouse.current, camera)

    const target = new THREE.Vector3()
    raycaster.current.ray.intersectPlane(zemin.current, target)

    if (target) {
      const maxX = balkonW / 2 - 0.3
      const maxZ = balkonD / 2 - 0.3
      const newX = Math.max(-maxX, Math.min(maxX, target.x - dragRef.current.offset.x))
      const newZ = Math.max(-maxZ, Math.min(maxZ, target.z - dragRef.current.offset.z))

      setEsyalar(prev =>
        prev.map(es =>
          es.id === dragRef.current.id
            ? { ...es, position: [newX, es.position[1], newZ] }
            : es
        )
      )
    }
  }, [camera, gl, balkonW, balkonD, setEsyalar])

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false
    gl.domElement.style.cursor = seciliId ? 'grab' : 'default'
  }, [gl, seciliId])

  useFrame(() => {
    const canvas = gl.domElement
    canvas.onpointerdown = onPointerDown
    canvas.onpointermove = onPointerMove
    canvas.onpointerup = onPointerUp
  })

  return null
}

export default function Sahne({ esyalar, setEsyalar, seciliId, setSeciliId, balkonW, balkonD, gorunum }) {
  const handleFloorClick = useCallback((point) => {
    setSeciliId(null)
  }, [setSeciliId])

  const handleEsyaClick = useCallback((id) => {
    setSeciliId(prev => prev === id ? null : id)
  }, [setSeciliId])

  return (
    <Canvas
      shadows
      camera={{ position: [4, 5, 6], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#0a0a1a']} />
      <fog attach="fog" args={['#0a0a1a', 15, 30]} />

      {/* Işıklar */}
      <ambientLight intensity={0.4} />
      <directionalLight
        castShadow
        position={[5, 10, 5]}
        intensity={1.2}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-3, 3, -3]} intensity={0.3} color="#4a6fa5" />

      {/* Kamera kontrolleri */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={gorunum === '3d'}
        minDistance={2}
        maxDistance={20}
        maxPolarAngle={gorunum === 'ust' ? 0.01 : Math.PI / 2.2}
        target={[0, 0, 0]}
      />

      {/* Balkon */}
      <Balkon genislik={balkonW} derinlik={balkonD} onFloorClick={handleFloorClick} />

      {/* Gölgeler */}
      <ContactShadows position={[0, 0.01, 0]} opacity={0.4} scale={10} blur={1} far={4} />

      {/* Eşyalar */}
      {esyalar.map(esya => (
        <Esya
          key={esya.id}
          esya={esya}
          secili={esya.id === seciliId}
          onClick={handleEsyaClick}
          balkonW={balkonW}
          balkonD={balkonD}
        />
      ))}

      {/* Sürükleme handler */}
      <DragHandler
        esyalar={esyalar}
        setEsyalar={setEsyalar}
        seciliId={seciliId}
        balkonW={balkonW}
        balkonD={balkonD}
      />
    </Canvas>
  )
}
