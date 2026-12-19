'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

export interface ArchitectureModule {
  id: string
  label: string
  subtitle: string
  position: [number, number, number]
  accent: string
  shape: 'core' | 'stack' | 'cloud' | 'frame' | 'relay' | 'grid'
}

export const ARCHITECTURE_MODULES: ArchitectureModule[] = [
  {
    id: 'ai',
    label: 'AI & Intelligence',
    subtitle: 'Adaptive models, orchestration & neural inference',
    position: [-2.05, 1.15, 0.75],
    accent: '#B47752',
    shape: 'core',
  },
  {
    id: 'software',
    label: 'Software Engineering',
    subtitle: 'Modular systems, clean architectures & resilient APIs',
    position: [2.05, 1.05, -0.55],
    accent: '#E5D5C3',
    shape: 'stack',
  },
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    subtitle: 'Scalable environments, containers & deployment pipelines',
    position: [2.15, -0.55, 0.85],
    accent: '#B47752',
    shape: 'cloud',
  },
  {
    id: 'apps',
    label: 'App Development',
    subtitle: 'Cross-platform web & mobile user interfaces',
    position: [-2.1, -0.55, -0.65],
    accent: '#E5D5C3',
    shape: 'frame',
  },
  {
    id: 'automation',
    label: 'Automation',
    subtitle: 'Intelligent workflows & autonomous operations',
    position: [0.15, 1.7, -1.25],
    accent: '#B47752',
    shape: 'relay',
  },
  {
    id: 'data',
    label: 'Data & APIs',
    subtitle: 'Real-time pipelines, schemas & service mesh',
    position: [-0.1, -1.25, 1.45],
    accent: '#E5D5C3',
    shape: 'grid',
  },
]

interface SceneProps {
  activeId: string | null
  onSelectModule: (id: string | null) => void
  reducedMotion: boolean
}

function ArchitecturalPlatforms() {
  return (
    <group>
      {/* Foundation Midnight Charcoal Deck */}
      <RoundedBox args={[5.4, 0.14, 4.2]} radius={0.05} position={[0, -1.85, 0]}>
        <meshStandardMaterial color="#171D1E" metalness={0.75} roughness={0.35} />
      </RoundedBox>

      {/* Copper Perimeter Accent Frame */}
      <mesh position={[0, -1.76, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.05, 2.12, 64]} />
        <meshStandardMaterial
          color="#B47752"
          emissive="#B47752"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Mid-tier Slate Green Architectural Slab */}
      <RoundedBox args={[3.4, 0.1, 2.6]} radius={0.04} position={[0, -0.95, -0.1]}>
        <meshStandardMaterial color="#354B4A" metalness={0.55} roughness={0.4} />
      </RoundedBox>

      {/* Translucent Glass Upper Plane */}
      <RoundedBox args={[2.5, 0.05, 1.9]} radius={0.03} position={[0, -0.1, 0]}>
        <meshPhysicalMaterial
          color="#E5D5C3"
          transparent
          opacity={0.14}
          roughness={0.15}
          metalness={0.2}
          transmission={0.35}
        />
      </RoundedBox>

      {/* Structural Vertical Pillars */}
      {[
        [-1.45, -1.4, -1.05],
        [1.45, -1.4, -1.05],
        [-1.45, -1.4, 0.95],
        [1.45, -1.4, 0.95],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.035, 0.035, 0.9, 12]} />
          <meshStandardMaterial color="#B47752" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}
    </group>
  )
}

function CentralIntelligentCore({ reducedMotion }: { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (reducedMotion) return
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45
      coreRef.current.rotation.x += delta * 0.2
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.3
      wireRef.current.rotation.z += delta * 0.15
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.28
    }
  })

  return (
    <group position={[0, 0.25, 0]}>
      {/* Inner Dark Obsidian Polyhedron */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial
          color="#202729"
          metalness={0.9}
          roughness={0.2}
          emissive="#B47752"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Outer Copper Wireframe Lattice */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[0.74, 1]} />
        <meshStandardMaterial
          color="#B47752"
          wireframe
          emissive="#B47752"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Precision Orbital Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[1.05, 0.02, 16, 80]} />
        <meshStandardMaterial
          color="#B47752"
          emissive="#B47752"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Precision Orbital Ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.45, 0.2]}>
        <torusGeometry args={[1.28, 0.014, 16, 80]} />
        <meshStandardMaterial
          color="#E5D5C3"
          emissive="#E5D5C3"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>
    </group>
  )
}

function TechModuleNode({
  module,
  isActive,
  onSelect,
  reducedMotion,
}: {
  module: ArchitectureModule
  isActive: boolean
  onSelect: (id: string | null) => void
  reducedMotion: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const glyphRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const targetScale = isActive ? 1.16 : 1
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.12
    )
    if (!reducedMotion && glyphRef.current) {
      glyphRef.current.rotation.y += delta * 0.6
    }
  })

  const content = (
    <group
      ref={groupRef}
      position={module.position}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
        onSelect(module.id)
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'auto'
        onSelect(null)
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(isActive ? null : module.id)
      }}
    >
      {/* Metallic Base Housing */}
      <RoundedBox args={[0.72, 0.22, 0.72]} radius={0.05} position={[0, -0.18, 0]}>
        <meshStandardMaterial
          color={isActive ? '#354B4A' : '#202729'}
          metalness={0.75}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Translucent Glass Enclosure */}
      <RoundedBox args={[0.64, 0.34, 0.64]} radius={0.05} position={[0, 0.08, 0]}>
        <meshPhysicalMaterial
          color="#FAF8F4"
          transparent
          opacity={isActive ? 0.28 : 0.16}
          roughness={0.12}
          metalness={0.15}
        />
      </RoundedBox>

      {/* Copper Perimeter Beacon Strip */}
      <RoundedBox args={[0.74, 0.035, 0.74]} radius={0.015} position={[0, -0.06, 0]}>
        <meshStandardMaterial
          color={module.accent}
          emissive={module.accent}
          emissiveIntensity={isActive ? 1.2 : 0.55}
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Distinct 3D Geometric Module Core */}
      <mesh ref={glyphRef} position={[0, 0.09, 0]}>
        {module.shape === 'core' && <octahedronGeometry args={[0.16, 0]} />}
        {module.shape === 'stack' && <boxGeometry args={[0.24, 0.2, 0.24]} />}
        {module.shape === 'cloud' && <dodecahedronGeometry args={[0.16, 0]} />}
        {module.shape === 'frame' && <torusGeometry args={[0.13, 0.04, 12, 24]} />}
        {module.shape === 'relay' && <torusKnotGeometry args={[0.11, 0.035, 48, 8]} />}
        {module.shape === 'grid' && <cylinderGeometry args={[0.15, 0.15, 0.2, 6]} />}
        <meshStandardMaterial
          color={module.accent}
          emissive={module.accent}
          emissiveIntensity={isActive ? 1.1 : 0.5}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  )

  if (reducedMotion) {
    return content
  }

  return (
    <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.35}>
      {content}
    </Float>
  )
}

function DataPathways({
  activeId,
  reducedMotion,
}: {
  activeId: string | null
  reducedMotion: boolean
}) {
  const packetRefs = useRef<(THREE.Mesh | null)[]>([])

  const curves = useMemo(() => {
    const coreOrigin = new THREE.Vector3(0, 0.25, 0)
    return ARCHITECTURE_MODULES.map((mod) => {
      const target = new THREE.Vector3(...mod.position)
      const mid = coreOrigin.clone().lerp(target, 0.5)
      mid.y += target.y >= 0 ? 0.45 : -0.35
      const curve = new THREE.QuadraticBezierCurve3(coreOrigin, mid, target)
      return {
        id: mod.id,
        curve,
        points: curve.getPoints(32),
      }
    })
  }, [])

  useFrame(({ clock }) => {
    if (reducedMotion) return
    const elapsed = clock.getElapsedTime()
    curves.forEach((item, idx) => {
      const mesh = packetRefs.current[idx]
      if (!mesh) return
      const t = (elapsed * 0.32 + idx * 0.17) % 1
      const pos = item.curve.getPointAt(t)
      mesh.position.copy(pos)
    })
  })

  return (
    <group>
      {curves.map((item, idx) => {
        const highlighted = activeId === item.id
        return (
          <group key={item.id}>
            <Line
              points={item.points}
              color={highlighted ? '#E5D5C3' : '#B47752'}
              lineWidth={highlighted ? 2.2 : 1.2}
              transparent
              opacity={highlighted ? 0.95 : 0.48}
            />
            <mesh
              ref={(el) => {
                packetRefs.current[idx] = el
              }}
              position={item.curve.getPointAt((idx * 0.17) % 1)}
            >
              <sphereGeometry args={[highlighted ? 0.06 : 0.045, 12, 12]} />
              <meshStandardMaterial
                color="#FAF8F4"
                emissive="#B47752"
                emissiveIntensity={1.6}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function AmbientDust({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 140
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Deterministic spatial distribution
      const angle = i * 2.39996
      const radius = 1.6 + ((i * 37) % 100) / 38
      arr[i * 3] = Math.cos(angle) * radius
      arr[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 3.8
      arr[i * 3 + 2] = Math.sin(angle) * radius
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.04
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#E5D5C3"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  )
}

function RiggedScene({ activeId, onSelectModule, reducedMotion }: SceneProps) {
  const rigRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!rigRef.current) return
    const targetX = state.pointer.y * 0.14
    const targetY = state.pointer.x * 0.22
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetX,
      0.05
    )
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetY,
      0.05
    )
  })

  return (
    <group ref={rigRef}>
      <ArchitecturalPlatforms />
      <CentralIntelligentCore reducedMotion={reducedMotion} />
      <DataPathways activeId={activeId} reducedMotion={reducedMotion} />
      {ARCHITECTURE_MODULES.map((mod) => (
        <TechModuleNode
          key={mod.id}
          module={mod}
          isActive={activeId === mod.id}
          onSelect={onSelectModule}
          reducedMotion={reducedMotion}
        />
      ))}
      <AmbientDust reducedMotion={reducedMotion} />
    </group>
  )
}

export default function DigitalArchitectureScene({
  activeId,
  onSelectModule,
  reducedMotion,
}: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0.4, 1.35, 6.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => onSelectModule(null)}
    >
      <ambientLight intensity={0.55} color="#FAF8F4" />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#FAF8F4" />
      <pointLight position={[0, 0.5, 0]} intensity={2.4} distance={7} color="#B47752" />
      <pointLight position={[-4, -1, -3]} intensity={1.2} color="#354B4A" />
      <spotLight
        position={[3.5, 4.5, 3]}
        angle={0.45}
        penumbra={0.8}
        intensity={1.5}
        color="#E5D5C3"
      />

      <RiggedScene
        activeId={activeId}
        onSelectModule={onSelectModule}
        reducedMotion={reducedMotion}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.45}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 1.85}
      />
    </Canvas>
  )
}
