import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function SandalyeModel({ color, size }) {
  const [w, h, d] = size
  return (
    <group>
      {/* Oturma yüzeyi */}
      <mesh castShadow position={[0, h * 0.45, 0]}>
        <boxGeometry args={[w, 0.05, d]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      {/* Sırt */}
      <mesh castShadow position={[0, h * 0.75, -d * 0.45]}>
        <boxGeometry args={[w, h * 0.5, 0.05]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      {/* Ayaklar */}
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz], i) => (
        <mesh key={i} castShadow position={[sx * w * 0.4, h * 0.22, sz * d * 0.4]}>
          <cylinderGeometry args={[0.025, 0.025, h * 0.45, 8]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function MasaModel({ color, size }) {
  const [w, h, d] = size
  return (
    <group>
      {/* Tabla */}
      <mesh castShadow position={[0, h, 0]}>
        <boxGeometry args={[w, 0.06, d]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* Ayaklar */}
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz], i) => (
        <mesh key={i} castShadow position={[sx * (w * 0.45 - 0.05), h / 2, sz * (d * 0.45 - 0.05)]}>
          <boxGeometry args={[0.06, h, 0.06]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function SezlongModel({ color, size }) {
  const [w, h, d] = size
  return (
    <group>
      {/* Gövde */}
      <mesh castShadow position={[0, h + 0.05, 0]}>
        <boxGeometry args={[w, 0.1, d]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      {/* Ayaklar */}
      {[-1, 1].map((sx, i) => (
        <mesh key={i} castShadow position={[sx * w * 0.45, h / 2, 0]}>
          <boxGeometry args={[0.05, h, d * 0.9]} />
          <meshStandardMaterial color="#555" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function SaksiModel({ color, size }) {
  const [w, h, d] = size
  return (
    <group>
      {/* Saksı */}
      <mesh castShadow position={[0, h * 0.25, 0]}>
        <cylinderGeometry args={[w * 0.4, w * 0.3, h * 0.4, 12]} />
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </mesh>
      {/* Bitki gövdesi */}
      <mesh castShadow position={[0, h * 0.6, 0]}>
        <cylinderGeometry args={[0.03, 0.03, h * 0.5, 6]} />
        <meshStandardMaterial color="#556B2F" roughness={1} />
      </mesh>
      {/* Yapraklar */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} castShadow position={[Math.sin(i * 1.57) * 0.15, h * 0.75, Math.cos(i * 1.57) * 0.15]} rotation={[0.3, i * 1.57, 0]}>
          <sphereGeometry args={[0.18, 8, 6]} />
          <meshStandardMaterial color={color} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

function BbqModel({ color, size }) {
  const [w, h, d] = size
  return (
    <group>
      {/* Izgara gövdesi */}
      <mesh castShadow position={[0, h * 0.65, 0]}>
        <sphereGeometry args={[w * 0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Kapak */}
      <mesh castShadow position={[0, h * 0.7, 0]}>
        <sphereGeometry args={[w * 0.5, 12, 8, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6]} />
        <meshStandardMaterial color="#222" metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Ayaklar */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} castShadow position={[Math.sin(i * 2.09) * w * 0.4, h * 0.3, Math.cos(i * 2.09) * w * 0.4]}>
          <cylinderGeometry args={[0.02, 0.02, h * 0.6, 6]} />
          <meshStandardMaterial color="#333" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function GenericModel({ color, size }) {
  const [w, h, d] = size
  return (
    <mesh castShadow position={[0, h / 2, 0]}>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  )
}

export default function Esya({ esya, secili, onClick, onPositionChange, balkonW, balkonD }) {
  const groupRef = useRef()
  const [dragging, setDragging] = useState(false)
  const dragStart = useRef(null)

  const { type, color, size, position, rotation } = esya

  const renderModel = () => {
    switch (type) {
      case 'sandalye': return <SandalyeModel color={color} size={size} />
      case 'masa': return <MasaModel color={color} size={size} />
      case 'sezlong': return <SezlongModel color={color} size={size} />
      case 'saksi': return <SaksiModel color={color} size={size} />
      case 'bbq': return <BbqModel color={color} size={size} />
      default: return <GenericModel color={color} size={size} />
    }
  }

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotation || 0, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onClick(esya.id)
      }}
    >
      {renderModel()}

      {/* Seçili göstergesi */}
      {secili && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(size[0], size[2]) * 0.6, Math.max(size[0], size[2]) * 0.65, 32]} />
          <meshBasicMaterial color="#e94560" />
        </mesh>
      )}
    </group>
  )
}
