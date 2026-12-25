import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveService } from '../../types';

interface PropWrapperProps {
  position: [number, number, number];
  active: boolean;
  label: string;
  accentHex: string;
  reducedMotion: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}

const ServiceProp: React.FC<PropWrapperProps> = ({
  position,
  active,
  label,
  accentHex,
  reducedMotion,
  onSelect,
  children,
}) => {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const lift = active ? 0.34 : hovered ? 0.22 : 0;
    const bob = reducedMotion ? 0 : Math.sin(t * 1.9 + position[0]) * 0.05;
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, position[1] + lift + bob, 0.1);
    ref.current.rotation.y += reducedMotion ? 0 : hovered || active ? 0.015 : 0.004;
    const s = active ? 1.18 : hovered ? 1.1 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Ground selection ring */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, active ? 0.56 : 0.5, 32]} />
        <meshBasicMaterial
          color={accentHex}
          transparent
          opacity={active ? 0.9 : hovered ? 0.55 : 0.22}
        />
      </mesh>
      <group
        ref={ref}
        position={[0, position[1], 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {children}
      </group>
      <Html position={[0, -0.25, 0.55]} center distanceFactor={8} zIndexRange={[10, 0]}>
        <button
          type="button"
          onClick={onSelect}
          className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide whitespace-nowrap transition-all border ${
            active
              ? 'bg-ink text-canvas border-ink shadow-md scale-105'
              : 'bg-paper/95 text-ink border-ink/15 hover:border-ink/40 shadow-sm'
          }`}
        >
          {label}
        </button>
      </Html>
    </group>
  );
};

interface VetTableCanvasProps {
  services: InteractiveService[];
  selectedId: InteractiveService['id'];
  onSelect: (id: InteractiveService['id']) => void;
  reducedMotion?: boolean;
}

const VetTableCanvas: React.FC<VetTableCanvasProps> = ({
  services,
  selectedId,
  onSelect,
  reducedMotion = false,
}) => {
  const byId = (id: InteractiveService['id']) => services.find((s) => s.id === id)!;

  return (
    <Canvas
      shadows
      dpr={[1, 1.7]}
      camera={{ position: [0, 2.3, 6.2], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} color="#FFF8EE" />
      <directionalLight position={[4, 6, 5]} intensity={1.25} color="#FFF1D8" castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.45} color="#CFE2E8" />

      {/* Warm travertine oval consultation table */}
      <mesh position={[0, -0.18, 0]} scale={[1.85, 1, 0.92]} receiveShadow>
        <cylinderGeometry args={[2.1, 2.18, 0.36, 48]} />
        <meshStandardMaterial color="#EFE6D8" roughness={0.82} />
      </mesh>

      {/* 1. Stethoscope — Consultation */}
      <ServiceProp
        position={[-2.55, 0.56, 0.1]}
        active={selectedId === 'consultation'}
        label="Stethoscope"
        accentHex={byId('consultation').accentHex}
        reducedMotion={reducedMotion}
        onSelect={() => onSelect('consultation')}
      >
        <mesh rotation={[0.4, 0, 0]} castShadow>
          <torusGeometry args={[0.28, 0.045, 12, 28, Math.PI * 1.4]} />
          <meshStandardMaterial color="#3B6655" roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.25, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.08, 24]} />
          <meshStandardMaterial color="#C9973B" roughness={0.22} metalness={0.8} />
        </mesh>
        <mesh position={[-0.22, 0.24, -0.05]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#16241F" roughness={0.2} />
        </mesh>
        <mesh position={[0.22, 0.24, -0.05]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#16241F" roughness={0.2} />
        </mesh>
      </ServiceProp>

      {/* 2. Medical Kit — Vaccination */}
      <ServiceProp
        position={[-1.28, 0.52, -0.35]}
        active={selectedId === 'vaccination'}
        label="Medical Kit"
        accentHex={byId('vaccination').accentHex}
        reducedMotion={reducedMotion}
        onSelect={() => onSelect('vaccination')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.68, 0.48, 0.34]} />
          <meshStandardMaterial color="#FAF5EE" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.29, 0]}>
          <torusGeometry args={[0.12, 0.032, 10, 20, Math.PI]} />
          <meshStandardMaterial color="#C86135" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.18]}>
          <boxGeometry args={[0.26, 0.08, 0.03]} />
          <meshStandardMaterial color="#C86135" />
        </mesh>
        <mesh position={[0, 0, 0.18]}>
          <boxGeometry args={[0.08, 0.26, 0.03]} />
          <meshStandardMaterial color="#C86135" />
        </mesh>
      </ServiceProp>

      {/* 3. Shampoo Bottle — Grooming */}
      <ServiceProp
        position={[0, 0.62, 0.15]}
        active={selectedId === 'grooming'}
        label="Shampoo"
        accentHex={byId('grooming').accentHex}
        reducedMotion={reducedMotion}
        onSelect={() => onSelect('grooming')}
      >
        <mesh castShadow>
          <capsuleGeometry args={[0.22, 0.4, 14, 24]} />
          <meshStandardMaterial color="#1F6B88" roughness={0.28} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.09, 0.1, 0.18, 18]} />
          <meshStandardMaterial color="#F7F3EC" roughness={0.35} />
        </mesh>
        <mesh position={[0.08, 0.48, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.18, 12]} />
          <meshStandardMaterial color="#F7F3EC" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.228, 0.228, 0.24, 24]} />
          <meshStandardMaterial color="#EFE8DD" roughness={0.7} />
        </mesh>
      </ServiceProp>

      {/* 4. Food Bowl — Nutrition */}
      <ServiceProp
        position={[1.28, 0.44, -0.35]}
        active={selectedId === 'nutrition'}
        label="Food Bowl"
        accentHex={byId('nutrition').accentHex}
        reducedMotion={reducedMotion}
        onSelect={() => onSelect('nutrition')}
      >
        <mesh castShadow>
          <cylinderGeometry args={[0.36, 0.28, 0.28, 28]} />
          <meshStandardMaterial color="#C9973B" roughness={0.32} metalness={0.42} />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.06, 24]} />
          <meshStandardMaterial color="#7C4D2B" roughness={0.9} />
        </mesh>
        <mesh position={[0.08, 0.16, 0.04]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color="#9A6237" roughness={0.85} />
        </mesh>
        <mesh position={[-0.08, 0.16, -0.04]}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color="#B17440" roughness={0.85} />
        </mesh>
      </ServiceProp>

      {/* 5. Medical Cross — Emergency */}
      <ServiceProp
        position={[2.55, 0.58, 0.1]}
        active={selectedId === 'emergency'}
        label="Emergency"
        accentHex={byId('emergency').accentHex}
        reducedMotion={reducedMotion}
        onSelect={() => onSelect('emergency')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.68, 0.18]} />
          <meshStandardMaterial color="#B43B2E" roughness={0.32} metalness={0.12} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[0.68, 0.24, 0.18]} />
          <meshStandardMaterial color="#B43B2E" roughness={0.32} metalness={0.12} />
        </mesh>
      </ServiceProp>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.22} scale={8.5} blur={2.4} far={3} />
    </Canvas>
  );
};

export default VetTableCanvas;
