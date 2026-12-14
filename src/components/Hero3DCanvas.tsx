import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface SculptureProps {
  scrollProgress: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const AbstractSculpture: React.FC<SculptureProps> = ({ scrollProgress, mouseRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + ((i * 37) % 100) * 0.02;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = mouseRef.current.x * 0.45 + scrollProgress * Math.PI * 1.1;
      const targetRotX = -mouseRef.current.y * 0.35 + scrollProgress * 0.6;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.06
      );
      const scaleTarget = 1 + scrollProgress * 0.14;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, scaleTarget, 0.08)
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.z = Math.sin(t * 0.45) * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.32;
      ring1Ref.current.rotation.y = t * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.26;
      ring2Ref.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.7} rotationIntensity={0.35} floatIntensity={0.55}>
        {/* Primary Metallic Obsidian-Copper Sculpture */}
        <mesh ref={coreRef}>
          <torusKnotGeometry args={[1.05, 0.3, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#1c1412"
            emissive="#8a2008"
            emissiveIntensity={0.45}
            metalness={0.9}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Translucent Warm Amber Inner Prism */}
        <mesh scale={0.58}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#f16b0d"
            emissive="#f16b0d"
            emissiveIntensity={0.35}
            metalness={0.2}
            roughness={0.08}
            transmission={0.55}
            thickness={1.2}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Precision Metallic Orbit Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.85, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#f5c69d"
            emissive="#f16b0d"
            emissiveIntensity={0.4}
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.5, 0.3]}>
          <torusGeometry args={[2.15, 0.01, 16, 120]} />
          <meshStandardMaterial
            color="#ffffff"
            metalness={0.9}
            roughness={0.25}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Orbiting Geometric Facets */}
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.05, Math.sin(angle) * 1.15, Math.sin(angle * 2) * 0.7]}
              scale={0.16}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#fff3e6"
                emissive="#f16b0d"
                emissiveIntensity={0.55}
                metalness={0.85}
                roughness={0.15}
              />
            </mesh>
          );
        })}

        {/* Subtle Ambient Dust */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePositions.length / 3}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial size={0.032} color="#ffd7b8" transparent opacity={0.65} />
        </points>
      </Float>
    </group>
  );
};

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const LightweightOrbFallback: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
    <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/20 bg-gradient-to-br from-[#F16B0D]/40 via-[#E61416]/25 to-transparent backdrop-blur-2xl shadow-[0_0_90px_rgba(241,107,13,0.45)] animate-pulse" />
    <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-white/30 rotate-45" />
  </div>
);

interface Hero3DCanvasProps {
  scrollProgress: number;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ scrollProgress }) => {
  const [webglSupported, setWebglSupported] = useState(true);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!webglSupported) {
    return <LightweightOrbFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<LightweightOrbFallback />}>
      <div className="w-full h-full pointer-events-none">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffd5b8" />
          <pointLight position={[-4, -3, 3]} intensity={2.2} color="#f16b0d" />
          <pointLight position={[2, -4, -2]} intensity={1.8} color="#e61416" />
          <AbstractSculpture scrollProgress={scrollProgress} mouseRef={mouseRef} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};
