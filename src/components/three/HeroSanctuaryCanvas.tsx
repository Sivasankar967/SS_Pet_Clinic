import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { StylizedBird, StylizedCat, StylizedDog } from './AnimalModels';
import { Species } from '../../types';

const CameraRig: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  useFrame((state) => {
    if (reducedMotion) return;
    const tx = state.pointer.x * 0.45;
    const ty = 1.65 + state.pointer.y * 0.22;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, tx, 0.045);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, ty, 0.045);
    state.camera.lookAt(0.45, 0.95, 0);
  });
  return null;
};

const SunlitArch: React.FC = () => {
  const leafRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!leafRef.current) return;
    leafRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
  });

  return (
    <group position={[0, -0.02, -2.1]}>
      {/* Warm travertine architectural arch backdrop */}
      <mesh position={[0, 2.0, -0.6]} receiveShadow>
        <torusGeometry args={[3.35, 0.34, 18, 64, Math.PI]} />
        <meshStandardMaterial color="#E6DAC9" roughness={0.82} />
      </mesh>
      {/* Sun disc */}
      <mesh position={[1.45, 2.65, -1.5]}>
        <circleGeometry args={[1.08, 48]} />
        <meshBasicMaterial color="#F1DFBD" />
      </mesh>
      {/* Soft sage botanical mound */}
      <mesh position={[-2.9, 0.35, -0.2]} scale={[1.3, 0.65, 1.1]} receiveShadow>
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshStandardMaterial color="#8DA596" roughness={0.88} />
      </mesh>
      <mesh ref={leafRef} position={[2.85, 0.42, -0.4]} scale={[1.15, 0.75, 0.95]} receiveShadow>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshStandardMaterial color="#C86135" roughness={0.82} />
      </mesh>
      {/* Rounded courtyard floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 1.6]} receiveShadow>
        <circleGeometry args={[6.8, 64]} />
        <meshStandardMaterial color="#EFE7DA" roughness={0.92} />
      </mesh>
    </group>
  );
};

interface HeroSanctuaryCanvasProps {
  reducedMotion?: boolean;
  onSelectSpecies?: (species: Species) => void;
}

const HeroSanctuaryCanvas: React.FC<HeroSanctuaryCanvasProps> = ({
  reducedMotion = false,
  onSelectSpecies,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.65, 6.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.82} color="#FFF6EA" />
      <directionalLight
        position={[4.5, 6.8, 5.2]}
        intensity={1.35}
        color="#FFF0D8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.5, 3.2, -2.5]} intensity={0.55} color="#CBE0E6" />
      <hemisphereLight args={['#FFF9F0', '#D9CBB7', 0.45]} />

      <CameraRig reducedMotion={reducedMotion} />
      <group position={[1.15, -0.05, 0]}>
        <SunlitArch />

        {/* Babu — Stylized Indie Dog walking into the hero scene */}
        <group onClick={() => onSelectSpecies?.('dog')}>
          <StylizedDog
            position={[-0.7, 0, 0.65]}
            rotation={[0, 0.46, 0]}
            scale={1.06}
            action="walk"
            reducedMotion={reducedMotion}
            interactiveGaze
          />
        </group>

        {/* Terracotta pedestal + Meera — Cat stretching & blinking */}
        <group position={[1.55, 0, 0.15]} onClick={() => onSelectSpecies?.('cat')}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.74, 0.82, 0.5, 36]} />
            <meshStandardMaterial color="#DFCBB3" roughness={0.78} />
          </mesh>
          <StylizedCat
            position={[0, 0.5, 0]}
            rotation={[0, -0.6, 0]}
            scale={0.96}
            action="stretch"
            reducedMotion={reducedMotion}
            interactiveGaze
          />
        </group>

        {/* Kavi — Emerald Ringneck Parakeet flying across the sky */}
        <group onClick={() => onSelectSpecies?.('bird')}>
          <StylizedBird
            position={[0.15, 2.38, -0.25]}
            scale={0.94}
            action="fly"
            reducedMotion={reducedMotion}
          />
        </group>
      </group>

      {/* Subtle floating brass pollen orbs */}
      {!reducedMotion && (
        <>
          <Float speed={1.6} floatIntensity={0.4} position={[-2.2, 2.4, -0.8]}>
            <mesh>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshStandardMaterial color="#C9973B" roughness={0.3} metalness={0.5} />
            </mesh>
          </Float>
          <Float speed={1.3} floatIntensity={0.5} position={[2.4, 2.1, -0.6]}>
            <mesh>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color="#3B6655" roughness={0.5} />
            </mesh>
          </Float>
        </>
      )}

      <ContactShadows
        position={[0, 0.01, 0.3]}
        opacity={0.28}
        scale={10}
        blur={2.2}
        far={4}
        color="#3D3125"
      />
    </Canvas>
  );
};

export default HeroSanctuaryCanvas;
