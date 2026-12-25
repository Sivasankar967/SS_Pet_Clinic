import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CharacterProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  action?: string;
  reducedMotion?: boolean;
  interactiveGaze?: boolean;
  onClick?: () => void;
}

/**
 * Stylized-realistic articulated Golden Indie Dog ("Babu")
 * - Walking leg cycle, wagging curved tail, floppy ear sway
 * - Real eyelid blinking + smooth pointer gaze tracking
 */
export const StylizedDog: React.FC<CharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  action = 'walk',
  reducedMotion = false,
  interactiveGaze = true,
  onClick,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);
  const earLRef = useRef<THREE.Mesh>(null);
  const earRRef = useRef<THREE.Mesh>(null);
  const legFL = useRef<THREE.Mesh>(null);
  const legFR = useRef<THREE.Mesh>(null);
  const legBL = useRef<THREE.Mesh>(null);
  const legBR = useRef<THREE.Mesh>(null);
  const eyeLRef = useRef<THREE.Mesh>(null);
  const eyeRRef = useRef<THREE.Mesh>(null);
  const walkProgress = useRef(0);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const g = rootRef.current;
    if (!g) return;

    if (reducedMotion) {
      g.position.set(position[0], position[1], position[2]);
      return;
    }

    // Subtle walk-in entrance feel when action === 'walk'
    const isWalking = action === 'walk';
    const isSitting = action === 'sit';
    const isPlaying = action === 'play';

    if (isWalking) {
      walkProgress.current = Math.min(walkProgress.current + dt * 0.45, 1);
      const ease = 1 - Math.pow(1 - walkProgress.current, 3);
      g.position.x = THREE.MathUtils.lerp(position[0] - 1.4, position[0], ease);
      g.position.y = position[1] + Math.abs(Math.sin(t * 5.2)) * (ease < 0.99 ? 0.08 : 0.025);
      g.position.z = position[2];
    } else if (isPlaying) {
      g.position.x = position[0];
      g.position.y = position[1] + Math.abs(Math.sin(t * 6.5)) * 0.24;
      g.position.z = position[2];
    } else {
      g.position.set(position[0], position[1] - (isSitting ? 0.09 : 0), position[2]);
    }

    // Head gaze following pointer
    if (headRef.current) {
      const targetY = interactiveGaze ? state.pointer.x * 0.42 : Math.sin(t * 0.8) * 0.14;
      const targetX = interactiveGaze ? -state.pointer.y * 0.22 : Math.sin(t * 1.1) * 0.05;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetX + (isPlaying ? -0.14 : 0),
        0.08,
      );
      headRef.current.rotation.z = Math.sin(t * 1.2) * 0.04;
    }

    // Tail wag speed varies by mood
    if (tailRef.current) {
      const speed = isPlaying ? 13 : isWalking ? 8 : 5;
      tailRef.current.rotation.z = Math.sin(t * speed) * (isPlaying ? 0.55 : 0.36);
      tailRef.current.rotation.x = isPlaying ? 0.45 : 0.2;
    }

    // Ear sway
    if (earLRef.current && earRRef.current) {
      const sway = Math.sin(t * 4.5) * 0.08;
      earLRef.current.rotation.z = 0.32 + sway;
      earRRef.current.rotation.z = -0.32 - sway;
    }

    // Leg cycle
    const gaitAmp = isPlaying ? 0.48 : isWalking ? 0.32 : 0;
    const gaitFreq = isPlaying ? 8 : 5.2;
    if (legFL.current && legFR.current && legBL.current && legBR.current) {
      if (isSitting) {
        legBL.current.rotation.x = -0.75;
        legBR.current.rotation.x = -0.75;
        legFL.current.rotation.x = 0.12;
        legFR.current.rotation.x = 0.12;
      } else {
        legFL.current.rotation.x = Math.sin(t * gaitFreq) * gaitAmp;
        legBR.current.rotation.x = Math.sin(t * gaitFreq) * gaitAmp;
        legFR.current.rotation.x = -Math.sin(t * gaitFreq) * gaitAmp;
        legBL.current.rotation.x = -Math.sin(t * gaitFreq) * gaitAmp;
      }
    }

    // Periodic natural blink every ~4.2s
    const blinkPhase = t % 4.2;
    const blinkScale = blinkPhase > 4.02 && blinkPhase < 4.18 ? 0.12 : 1;
    if (eyeLRef.current && eyeRRef.current) {
      eyeLRef.current.scale.y = blinkScale;
      eyeRRef.current.scale.y = blinkScale;
    }
  });

  const coat = '#D9804D';
  const coatDark = '#A94D26';
  const cream = '#F8EFE4';

  return (
    <group ref={rootRef} position={position} rotation={rotation} scale={scale} onClick={onClick}>
      {/* Torso */}
      <mesh position={[0, 0.78, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.32, 0.72, 16, 24]} />
        <meshStandardMaterial color={coat} roughness={0.62} metalness={0.02} />
      </mesh>
      {/* Cream chest tuft */}
      <mesh position={[0.42, 0.72, 0]} castShadow>
        <sphereGeometry args={[0.26, 20, 20]} />
        <meshStandardMaterial color={cream} roughness={0.7} />
      </mesh>

      {/* Collar & Marigold Tag */}
      <mesh position={[0.4, 0.96, 0]} rotation={[0.2, 0, -0.7]}>
        <torusGeometry args={[0.24, 0.038, 12, 28]} />
        <meshStandardMaterial color="#1F6B88" roughness={0.4} metalness={0.15} />
      </mesh>
      <mesh position={[0.6, 0.78, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.02, 20]} />
        <meshStandardMaterial color="#C9973B" roughness={0.25} metalness={0.75} />
      </mesh>

      {/* Legs */}
      <mesh ref={legFL} position={[0.34, 0.36, 0.18]} castShadow>
        <capsuleGeometry args={[0.095, 0.42, 10, 16]} />
        <meshStandardMaterial color={coat} roughness={0.65} />
      </mesh>
      <mesh ref={legFR} position={[0.34, 0.36, -0.18]} castShadow>
        <capsuleGeometry args={[0.095, 0.42, 10, 16]} />
        <meshStandardMaterial color={coat} roughness={0.65} />
      </mesh>
      <mesh ref={legBL} position={[-0.36, 0.36, 0.18]} castShadow>
        <capsuleGeometry args={[0.105, 0.42, 10, 16]} />
        <meshStandardMaterial color={coatDark} roughness={0.65} />
      </mesh>
      <mesh ref={legBR} position={[-0.36, 0.36, -0.18]} castShadow>
        <capsuleGeometry args={[0.105, 0.42, 10, 16]} />
        <meshStandardMaterial color={coatDark} roughness={0.65} />
      </mesh>

      {/* Tail */}
      <group ref={tailRef} position={[-0.58, 0.94, 0]}>
        <mesh position={[-0.14, 0.24, 0]} rotation={[0, 0, 0.62]} castShadow>
          <capsuleGeometry args={[0.068, 0.42, 10, 16]} />
          <meshStandardMaterial color={coatDark} roughness={0.65} />
        </mesh>
      </group>

      {/* Articulated Head */}
      <group ref={headRef} position={[0.56, 1.18, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.33, 28, 28]} />
          <meshStandardMaterial color="#E69564" roughness={0.58} />
        </mesh>
        {/* Snout */}
        <mesh position={[0.26, -0.06, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.135, 0.14, 12, 16]} />
          <meshStandardMaterial color={cream} roughness={0.68} />
        </mesh>
        {/* Nose */}
        <mesh position={[0.42, -0.02, 0]}>
          <sphereGeometry args={[0.062, 16, 16]} />
          <meshStandardMaterial color="#1A2420" roughness={0.2} metalness={0.1} />
        </mesh>
        {/* Expressive Eyes */}
        <mesh ref={eyeLRef} position={[0.24, 0.1, 0.14]}>
          <sphereGeometry args={[0.052, 16, 16]} />
          <meshStandardMaterial color="#16241F" roughness={0.08} metalness={0.2} />
        </mesh>
        <mesh position={[0.28, 0.12, 0.155]}>
          <sphereGeometry args={[0.017, 10, 10]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh ref={eyeRRef} position={[0.24, 0.1, -0.14]}>
          <sphereGeometry args={[0.052, 16, 16]} />
          <meshStandardMaterial color="#16241F" roughness={0.08} metalness={0.2} />
        </mesh>
        <mesh position={[0.28, 0.12, -0.155]}>
          <sphereGeometry args={[0.017, 10, 10]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        {/* Soft Eyebrows */}
        <mesh position={[0.22, 0.21, 0.14]} rotation={[0.1, 0, 0.2]}>
          <capsuleGeometry args={[0.02, 0.05, 6, 8]} />
          <meshStandardMaterial color={cream} roughness={0.7} />
        </mesh>
        <mesh position={[0.22, 0.21, -0.14]} rotation={[-0.1, 0, 0.2]}>
          <capsuleGeometry args={[0.02, 0.05, 6, 8]} />
          <meshStandardMaterial color={cream} roughness={0.7} />
        </mesh>
        {/* Floppy Indie Ears */}
        <mesh ref={earLRef} position={[-0.04, 0.14, 0.28]} rotation={[0.35, 0, 0.32]} castShadow>
          <capsuleGeometry args={[0.095, 0.24, 10, 16]} />
          <meshStandardMaterial color={coatDark} roughness={0.68} />
        </mesh>
        <mesh ref={earRRef} position={[-0.04, 0.14, -0.28]} rotation={[-0.35, 0, -0.32]} castShadow>
          <capsuleGeometry args={[0.095, 0.24, 10, 16]} />
          <meshStandardMaterial color={coatDark} roughness={0.68} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Stylized-realistic Amber-Cream Cat ("Meera")
 * - Rhythmic yoga stretch, emerald eye blinks, gentle tail curl & ear twitch
 */
export const StylizedCat: React.FC<CharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  action = 'stretch',
  reducedMotion = false,
  interactiveGaze = true,
  onClick,
}) => {
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);
  const eyeLRef = useRef<THREE.Mesh>(null);
  const eyeRRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const isStretch = action === 'stretch';
    const isBlink = action === 'blink';

    if (bodyRef.current) {
      const stretchWave = isStretch ? (Math.sin(t * 1.4) + 1) * 0.5 : 0;
      bodyRef.current.rotation.z = THREE.MathUtils.lerp(
        bodyRef.current.rotation.z,
        stretchWave * 0.14,
        0.06,
      );
      bodyRef.current.scale.y = 1 + Math.sin(t * 1.8) * 0.025;
      bodyRef.current.scale.x = 1 + stretchWave * 0.06;
    }

    if (headRef.current) {
      const gx = interactiveGaze ? state.pointer.x * 0.36 : Math.sin(t * 0.7) * 0.12;
      const gy = interactiveGaze ? -state.pointer.y * 0.18 : 0;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, gx, 0.07);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, gy, 0.07);
    }

    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 1.7) * 0.25;
      tailRef.current.rotation.y = Math.cos(t * 1.1) * 0.22;
    }

    // Slow affectionate feline blink
    const phase = isBlink ? (t % 1.8) : (t % 4.6);
    const closed = isBlink ? phase > 1.0 && phase < 1.55 : phase > 4.25 && phase < 4.55;
    const sy = closed ? 0.1 : 1;
    if (eyeLRef.current && eyeRRef.current) {
      eyeLRef.current.scale.y = THREE.MathUtils.lerp(eyeLRef.current.scale.y, sy, 0.28);
      eyeRRef.current.scale.y = THREE.MathUtils.lerp(eyeRRef.current.scale.y, sy, 0.28);
    }
  });

  const ginger = '#E5A572';
  const patch = '#524036';
  const cream = '#FAF4EC';

  return (
    <group position={position} rotation={rotation} scale={scale} onClick={onClick}>
      <group ref={bodyRef}>
        {/* Seated pear torso */}
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.29, 0.42, 16, 24]} />
          <meshStandardMaterial color={ginger} roughness={0.62} />
        </mesh>
        {/* Cream bib */}
        <mesh position={[0.16, 0.48, 0]}>
          <sphereGeometry args={[0.22, 18, 18]} />
          <meshStandardMaterial color={cream} roughness={0.7} />
        </mesh>
        {/* Front Paws */}
        <mesh position={[0.23, 0.11, 0.12]} castShadow>
          <capsuleGeometry args={[0.072, 0.14, 10, 12]} />
          <meshStandardMaterial color={cream} roughness={0.68} />
        </mesh>
        <mesh position={[0.23, 0.11, -0.12]} castShadow>
          <capsuleGeometry args={[0.072, 0.14, 10, 12]} />
          <meshStandardMaterial color={cream} roughness={0.68} />
        </mesh>

        {/* Graceful curled tail */}
        <group ref={tailRef} position={[-0.24, 0.16, 0]}>
          <mesh position={[-0.14, 0.28, 0.1]} rotation={[0.3, 0.2, 0.45]} castShadow>
            <capsuleGeometry args={[0.055, 0.52, 10, 16]} />
            <meshStandardMaterial color={patch} roughness={0.68} />
          </mesh>
        </group>

        {/* Head */}
        <group ref={headRef} position={[0.06, 1.0, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.275, 28, 28]} />
            <meshStandardMaterial color={ginger} roughness={0.56} />
          </mesh>
          {/* Calico forehead mark */}
          <mesh position={[0.04, 0.21, -0.06]} scale={[0.9, 0.45, 0.9]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color={patch} roughness={0.65} />
          </mesh>
          {/* Pointed ears */}
          <mesh position={[-0.02, 0.28, 0.18]} rotation={[0.22, 0, -0.12]} castShadow>
            <coneGeometry args={[0.1, 0.22, 12]} />
            <meshStandardMaterial color={ginger} roughness={0.6} />
          </mesh>
          <mesh position={[-0.02, 0.28, -0.18]} rotation={[-0.22, 0, -0.12]} castShadow>
            <coneGeometry args={[0.1, 0.22, 12]} />
            <meshStandardMaterial color={patch} roughness={0.6} />
          </mesh>
          {/* Emerald Eyes */}
          <mesh ref={eyeLRef} position={[0.23, 0.04, 0.115]}>
            <sphereGeometry args={[0.052, 16, 16]} />
            <meshStandardMaterial color="#2D6E55" roughness={0.08} metalness={0.18} />
          </mesh>
          <mesh position={[0.27, 0.055, 0.125]}>
            <sphereGeometry args={[0.016, 8, 8]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh ref={eyeRRef} position={[0.23, 0.04, -0.115]}>
            <sphereGeometry args={[0.052, 16, 16]} />
            <meshStandardMaterial color="#2D6E55" roughness={0.08} metalness={0.18} />
          </mesh>
          <mesh position={[0.27, 0.055, -0.125]}>
            <sphereGeometry args={[0.016, 8, 8]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Tiny nose */}
          <mesh position={[0.27, -0.04, 0]}>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshStandardMaterial color="#C86135" roughness={0.35} />
          </mesh>
          {/* Collar accent */}
          <mesh position={[-0.02, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.028, 10, 24]} />
            <meshStandardMaterial color="#3B6655" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * Stylized Emerald Ringneck Parakeet ("Kavi")
 * - Flies across the scene in a serene figure-8 arc with layered flapping wings
 * - Or perches & chirps inside Feather Paradise
 */
export const StylizedBird: React.FC<CharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  action = 'fly',
  reducedMotion = false,
  onClick,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const wingLRef = useRef<THREE.Group>(null);
  const wingRRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = rootRef.current;
    if (!g) return;

    if (reducedMotion) {
      g.position.set(position[0], position[1], position[2]);
      return;
    }

    const isFlying = action === 'fly';
    const isSinging = action === 'sing';

    if (isFlying) {
      const fx = Math.sin(t * 0.72) * 2.25;
      const fy = Math.sin(t * 1.44) * 0.34;
      const fz = Math.cos(t * 0.72) * 0.85;
      g.position.set(position[0] + fx, position[1] + fy, position[2] + fz);
      const dx = Math.cos(t * 0.72) * 2.25 * 0.72;
      const dz = -Math.sin(t * 0.72) * 0.85 * 0.72;
      g.rotation.y = Math.atan2(-dz, dx);
      g.rotation.z = Math.sin(t * 0.72) * 0.14;
    } else {
      g.position.set(position[0], position[1] + (isSinging ? Math.abs(Math.sin(t * 6)) * 0.05 : Math.sin(t * 2.2) * 0.02), position[2]);
      g.rotation.set(rotation[0], rotation[1] + Math.sin(t * 0.9) * 0.2, rotation[2]);
    }

    // Layered flapping wings
    if (wingLRef.current && wingRRef.current) {
      const flap = isFlying ? Math.sin(t * 15) * 0.72 : isSinging ? Math.sin(t * 10) * 0.24 : 0.06;
      wingLRef.current.rotation.x = 0.22 + flap;
      wingRRef.current.rotation.x = -0.22 - flap;
    }

    if (headRef.current) {
      headRef.current.rotation.z = isSinging ? Math.sin(t * 9) * 0.18 : Math.sin(t * 1.8) * 0.08;
    }
  });

  const emerald = '#3BA57C';
  const teal = '#1F6B88';
  const coral = '#C86135';

  return (
    <group ref={rootRef} position={position} rotation={rotation} scale={scale} onClick={onClick}>
      {/* Sleek Avian Body */}
      <mesh rotation={[0, 0, -0.45]} castShadow>
        <capsuleGeometry args={[0.17, 0.34, 14, 20]} />
        <meshStandardMaterial color={emerald} roughness={0.48} metalness={0.05} />
      </mesh>
      {/* Long Graceful Tail */}
      <mesh position={[-0.42, -0.18, 0]} rotation={[0, 0, -1.25]} castShadow>
        <coneGeometry args={[0.075, 0.65, 10]} />
        <meshStandardMaterial color={teal} roughness={0.42} />
      </mesh>

      {/* Ringneck collar */}
      <mesh position={[0.14, 0.16, 0]} rotation={[0.5, 0, -0.45]}>
        <torusGeometry args={[0.125, 0.018, 8, 20]} />
        <meshStandardMaterial color={coral} roughness={0.35} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0.24, 0.24, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.145, 20, 20]} />
          <meshStandardMaterial color="#46B88C" roughness={0.45} />
        </mesh>
        {/* Curved Coral Beak */}
        <mesh position={[0.15, -0.02, 0]} rotation={[0, 0, -1.35]}>
          <coneGeometry args={[0.055, 0.14, 12]} />
          <meshStandardMaterial color={coral} roughness={0.28} />
        </mesh>
        {/* Bright Eyes */}
        <mesh position={[0.08, 0.04, 0.11]}>
          <sphereGeometry args={[0.026, 12, 12]} />
          <meshStandardMaterial color="#16241F" roughness={0.1} />
        </mesh>
        <mesh position={[0.08, 0.04, -0.11]}>
          <sphereGeometry args={[0.026, 12, 12]} />
          <meshStandardMaterial color="#16241F" roughness={0.1} />
        </mesh>
      </group>

      {/* Left Wing */}
      <group ref={wingLRef} position={[0.02, 0.08, 0.15]}>
        <mesh position={[-0.08, 0, 0.2]} rotation={[0.1, 0.35, 0]} castShadow>
          <boxGeometry args={[0.38, 0.045, 0.42]} />
          <meshStandardMaterial color={teal} roughness={0.45} />
        </mesh>
      </group>

      {/* Right Wing */}
      <group ref={wingRRef} position={[0.02, 0.08, -0.15]}>
        <mesh position={[-0.08, 0, -0.2]} rotation={[-0.1, -0.35, 0]} castShadow>
          <boxGeometry args={[0.38, 0.045, 0.42]} />
          <meshStandardMaterial color={teal} roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};
