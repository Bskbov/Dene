import { useRef } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function Balkon({ genislik, derinlik, onFloorClick }) {
  const meshRef = useRef()
  const { camera, raycaster } = useThree()

  const w = genislik
  const d = derinlik
  const duvarKalinlik = 0.15
  const duvarYukseklik = 1.1
  const korkulukYukseklik = 0.9

  return (
    <group>
      {/* Zemin */}
      <mesh
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onFloorClick && onFloorClick(e.point)
        }}
      >
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color="#8a7a6a" roughness={0.8} />
      </mesh>

      {/* Zemin desen çizgileri */}
      <gridHelper args={[Math.max(w, d), Math.max(w, d), '#6a5a4a', '#6a5a4a']} position={[0, 0.01, 0]} />

      {/* Arka duvar */}
      <mesh castShadow receiveShadow position={[0, duvarYukseklik / 2, -d / 2 + duvarKalinlik / 2]}>
        <boxGeometry args={[w, duvarYukseklik, duvarKalinlik]} />
        <meshStandardMaterial color="#c8b89a" roughness={0.7} />
      </mesh>

      {/* Sol duvar */}
      <mesh castShadow receiveShadow position={[-w / 2 + duvarKalinlik / 2, duvarYukseklik / 2, 0]}>
        <boxGeometry args={[duvarKalinlik, duvarYukseklik, d]} />
        <meshStandardMaterial color="#c8b89a" roughness={0.7} />
      </mesh>

      {/* Sağ duvar */}
      <mesh castShadow receiveShadow position={[w / 2 - duvarKalinlik / 2, duvarYukseklik / 2, 0]}>
        <boxGeometry args={[duvarKalinlik, duvarYukseklik, d]} />
        <meshStandardMaterial color="#c8b89a" roughness={0.7} />
      </mesh>

      {/* Ön korkuluk - alt çubuk */}
      <mesh castShadow position={[0, 0.05, d / 2 - 0.05]}>
        <boxGeometry args={[w, 0.1, 0.05]} />
        <meshStandardMaterial color="#888" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Ön korkuluk - üst çubuk */}
      <mesh castShadow position={[0, korkulukYukseklik, d / 2 - 0.05]}>
        <boxGeometry args={[w, 0.08, 0.05]} />
        <meshStandardMaterial color="#888" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Korkuluk dikmeleri */}
      {Array.from({ length: Math.floor(w / 0.25) + 1 }).map((_, i) => {
        const x = -w / 2 + i * (w / (Math.floor(w / 0.25)))
        return (
          <mesh key={i} castShadow position={[x, korkulukYukseklik / 2, d / 2 - 0.05]}>
            <cylinderGeometry args={[0.02, 0.02, korkulukYukseklik, 8]} />
            <meshStandardMaterial color="#999" metalness={0.7} roughness={0.2} />
          </mesh>
        )
      })}

      {/* Tavan (şeffaf) */}
      <mesh position={[0, 2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w + 1, d + 1]} />
        <meshStandardMaterial color="#4a6fa5" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
