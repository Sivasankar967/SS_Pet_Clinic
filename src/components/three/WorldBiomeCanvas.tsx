import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls } from '@react-three/drei';
import { StylizedBird, StylizedCat, StylizedDog } from './AnimalModels';
import { Species } from '../../types';

interface WorldBiomeCanvasProps {
  species: Species;
  action: string;
  accentHex: string;
  reducedMotion?: boolean;
  compact?: boolean;
}

const WorldBiomeCanvas: React.FC<WorldBiomeCanvasProps> = ({
  species,
  action,
  accentHex,
  reducedMotion = false,
  compact = false,
}) => {
  const floorColor =
    species === 'dog' ? '#ECE0D2' : species === 'cat' ? '#DCE6DF' : '#DAEAF0';
  const ringColor =
    species === 'dog' ? '#C86135' : species === 'cat' ? '#3B6655' : '#1F6B88';

  return (
    <Canvas
      shadows
      dpr={[1, 1.7]}
      camera={{ position: [0.3, compact ? 1.55 : 1.75, compact ? 4.3 : 4.8], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.88} color="#FFF8EE" />
      <directionalLight position={[4, 6, 4]} intensity={1.25} color="#FFF1DB" castShadow />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color={accentHex} />

      {/* Biome Plinth */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <cylinderGeometry args={[2.5, 2.7, 0.28, 48]} />
        <meshStandardMaterial color={floorColor} roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.55, -1.65]}>
        <torusGeometry args={[2.0, 0.14, 16, 48, Math.PI]} />
        <meshStandardMaterial color={ringColor} roughness={0.75} transparent opacity={0.32} />
      </mesh>

      {species === 'dog' && (
        <>
          <StylizedDog
            position={[0.15, 0, 0.1]}
            rotation={[0, -0.35, 0]}
            scale={1.22}
            action={action}
            reducedMotion={reducedMotion}
          />
          {/* Playful terracotta ball prop */}
          <Float speed={action === 'play' ? 3 : 1} floatIntensity={action === 'play' ? 0.35 : 0.05} position={[1.25, 0.2, 0.55]}>
            <mesh castShadow>
              <sphereGeometry args={[0.18, 20, 20]} />
              <meshStandardMaterial color="#C9973B" roughness={0.35} />
            </mesh>
          </Float>
        </>
      )}

      {species === 'cat' && (
        <>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.92, 1.0, 0.44, 36]} />
            <meshStandardMaterial color="#C8D7CE" roughness={0.82} />
          </mesh>
          <StylizedCat
            position={[0, 0.44, 0]}
            rotation={[0, 0.38, 0]}
            scale={1.2}
            action={action}
            reducedMotion={reducedMotion}
          />
          {/* Floating botanical orbs */}
          {!reducedMotion && (
            <>
              <Float speed={1.2} floatIntensity={0.45} position={[-1.25, 1.65, 0.3]}>
                <mesh>
                  <sphereGeometry args={[0.09, 14, 14]} />
                  <meshStandardMaterial color="#5C8A74" roughness={0.5} />
                </mesh>
              </Float>
              <Float speed={1.5} floatIntensity={0.35} position={[1.25, 1.95, -0.2]}>
                <mesh>
                  <sphereGeometry args={[0.07, 14, 14]} />
                  <meshStandardMaterial color="#C9973B" roughness={0.4} />
                </mesh>
              </Float>
            </>
          )}
        </>
      )}

      {species === 'bird' && (
        <>
          {/* Brass aviary perch */}
          <group position={[0, 0.9, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 2.2, 16]} />
              <meshStandardMaterial color="#C9973B" roughness={0.28} metalness={0.78} />
            </mesh>
            <mesh position={[-1.05, -0.45, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.92, 14]} />
              <meshStandardMaterial color="#C9973B" roughness={0.3} metalness={0.75} />
            </mesh>
            <mesh position={[1.05, -0.45, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.92, 14]} />
              <meshStandardMaterial color="#C9973B" roughness={0.3} metalness={0.75} />
            </mesh>
          </group>
          <StylizedBird
            position={action === 'fly' ? [0, 1.55, 0] : [0, 1.12, 0]}
            rotation={[0, -0.45, 0]}
            scale={action === 'fly' ? 1.15 : 1.48}
            action={action}
            reducedMotion={reducedMotion}
          />
        </>
      )}

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.26}
        scale={7}
        blur={2.2}
        far={4}
      />

      {!compact && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3.1}
          maxPolarAngle={Math.PI / 2.15}
        />
      )}
    </Canvas>
  );
};

export default WorldBiomeCanvas;
