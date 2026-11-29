import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createCurvedRoofGeometry,
  createLanternBodyGeometry,
  createMoonGateWallGeometry,
  createScholarRockGeometry,
} from '../../utils/proceduralGeometry';
import { getProceduralTextures } from '../../utils/proceduralTextures';

interface PalaceLanternProps {
  position: [number, number, number];
  scale?: number;
  phaseOffset?: number;
  withLight?: boolean;
}

/**
 * Composite 7-part traditional Chinese hanging silk palace lantern.
 */
export function PalaceLantern({
  position,
  scale = 1,
  phaseOffset = 0,
  withLight = false,
}: PalaceLanternProps) {
  const lightRef = useRef<THREE.PointLight>(null);
  const bodyMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const bodyGeom = useMemo(() => createLanternBodyGeometry(0.24, 0.54), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const flicker =
      1 + Math.sin(t * 2.2 + phaseOffset) * 0.06 + Math.sin(t * 4.8 + phaseOffset * 2) * 0.03;
    if (lightRef.current) {
      lightRef.current.intensity = 3.2 * flicker;
    }
    if (bodyMatRef.current) {
      bodyMatRef.current.emissiveIntensity = 1.95 * flicker;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Suspension cord */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.36, 8]} />
        <meshStandardMaterial color="#1a1412" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Upper bronze collar */}
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.11, 0.15, 0.06, 16]} />
        <meshStandardMaterial color="#cfa55b" roughness={0.28} metalness={0.88} />
      </mesh>
      {/* Warm translucent silk lantern body */}
      <mesh geometry={bodyGeom}>
        <meshStandardMaterial
          ref={bodyMatRef}
          color="#ffd17a"
          emissive="#f49d37"
          emissiveIntensity={1.95}
          roughness={0.42}
          metalness={0.05}
        />
      </mesh>
      {/* Subtle bronze rib rings */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.215, 0.008, 6, 20]} />
        <meshStandardMaterial color="#b38840" roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.215, 0.008, 6, 20]} />
        <meshStandardMaterial color="#b38840" roughness={0.35} metalness={0.8} />
      </mesh>
      {/* Lower bronze collar */}
      <mesh position={[0, -0.27, 0]}>
        <cylinderGeometry args={[0.15, 0.1, 0.06, 16]} />
        <meshStandardMaterial color="#cfa55b" roughness={0.28} metalness={0.88} />
      </mesh>
      {/* Vermilion silk tassel */}
      <mesh position={[0, -0.41, 0]}>
        <coneGeometry args={[0.045, 0.24, 12]} />
        <meshStandardMaterial color="#9e2f24" roughness={0.82} metalness={0.05} />
      </mesh>
      {withLight && (
        <pointLight
          ref={lightRef}
          color="#ffb75c"
          intensity={3.2}
          distance={11}
          decay={2}
          position={[0, -0.05, 0]}
        />
      )}
    </group>
  );
}

interface StoneLanternProps {
  position: [number, number, number];
  scale?: number;
  phaseOffset?: number;
}

/**
 * Composite 6-part carved granite garden lantern.
 */
export function StoneGardenLantern({
  position,
  scale = 1,
  phaseOffset = 0,
}: StoneLanternProps) {
  const glowRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (glowRef.current) {
      const t = clock.getElapsedTime();
      glowRef.current.emissiveIntensity =
        1.85 + Math.sin(t * 2.1 + phaseOffset) * 0.14;
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.3, 0.16, 6]} />
        <meshStandardMaterial color="#677078" roughness={0.85} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.13, 0.56, 8]} />
        <meshStandardMaterial color="#768088" roughness={0.82} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.16, 0.1, 6]} />
        <meshStandardMaterial color="#667078" roughness={0.8} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.26, 6]} />
        <meshStandardMaterial
          ref={glowRef}
          color="#ffe5aa"
          emissive="#f6ab44"
          emissiveIntensity={1.85}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, 1.12, 0]} castShadow>
        <coneGeometry args={[0.34, 0.22, 6]} />
        <meshStandardMaterial color="#4e5760" roughness={0.78} metalness={0.12} />
      </mesh>
      <mesh position={[0, 1.26, 0]}>
        <sphereGeometry args={[0.06, 10, 10]} />
        <meshStandardMaterial color="#d4aa62" roughness={0.32} metalness={0.78} />
      </mesh>
    </group>
  );
}

/**
 * Slender tall courtyard post lantern (matching poetic twilight pathways).
 */
export function GroundPathLantern({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[0.18, 0.08, 0.18]} />
        <meshStandardMaterial color="#3c4347" roughness={0.78} metalness={0.14} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[0.075, 0.72, 0.075]} />
        <meshStandardMaterial color="#27221e" roughness={0.58} metalness={0.28} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.15, 0.2, 0.15]} />
        <meshStandardMaterial
          color="#ffebc0"
          emissive="#f4ad48"
          emissiveIntensity={2.05}
          roughness={0.32}
        />
      </mesh>
      <mesh position={[0, 0.99, 0]} castShadow>
        <coneGeometry args={[0.18, 0.1, 4]} />
        <meshStandardMaterial color="#242a2f" roughness={0.55} metalness={0.25} />
      </mesh>
    </group>
  );
}

/**
 * Carved marble/granite courtyard balustrade segment.
 */
export function StoneBalustrade({
  length,
  position,
  rotationY = 0,
}: {
  length: number;
  position: [number, number, number];
  rotationY?: number;
}) {
  const postCount = Math.max(2, Math.round(length / 1.8) + 1);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Bottom curb rail */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, 0.14, 0.16]} />
        <meshStandardMaterial color="#7d868f" roughness={0.75} metalness={0.06} />
      </mesh>
      {/* Top sculpted handrail */}
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, 0.1, 0.16]} />
        <meshStandardMaterial color="#8a939c" roughness={0.72} metalness={0.08} />
      </mesh>
      {/* Vertical balusters & lotus posts */}
      {Array.from({ length: postCount }).map((_, i) => {
        const x = -length * 0.5 + (i / Math.max(1, postCount - 1)) * length;
        return (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, 0.36, 0]} castShadow>
              <boxGeometry args={[0.14, 0.62, 0.18]} />
              <meshStandardMaterial color="#838c94" roughness={0.74} />
            </mesh>
            <mesh position={[0, 0.72, 0]} castShadow>
              <sphereGeometry args={[0.08, 10, 10]} />
              <meshStandardMaterial color="#96a0a8" roughness={0.65} metalness={0.1} />
            </mesh>
          </group>
        );
      })}
      {/* Infill panels */}
      {Array.from({ length: postCount - 1 }).map((_, i) => {
        const segW = length / (postCount - 1);
        const x = -length * 0.5 + (i + 0.5) * segW;
        return (
          <mesh key={i} position={[x, 0.34, 0]} receiveShadow>
            <boxGeometry args={[segW - 0.18, 0.36, 0.08]} />
            <meshStandardMaterial color="#6e7780" roughness={0.78} />
          </mesh>
        );
      })}
    </group>
  );
}

interface CurvedPavilionRoofProps {
  width: number;
  depth: number;
  height: number;
  eaveFlare?: number;
  position?: [number, number, number];
  highlighted?: boolean;
  eaveGlowIntensity?: number;
}

/**
 * Multi-part traditional Chinese curved slate roof with hip ridges, rafters, bracket beams, and warm eave under-glow.
 */
export function CurvedPavilionRoof({
  width,
  depth,
  height,
  eaveFlare = 0.52,
  position = [0, 0, 0],
  highlighted = false,
  eaveGlowIntensity = 1.45,
}: CurvedPavilionRoofProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const roofGeom = useMemo(
    () => createCurvedRoofGeometry(width, depth, height, eaveFlare),
    [width, depth, height, eaveFlare]
  );

  const glowStrength = highlighted ? eaveGlowIntensity * 1.65 : eaveGlowIntensity;
  const glowColor = highlighted ? '#ffd482' : '#f4b55c';
  const rafterCount = Math.max(6, Math.floor(width / 0.85));

  return (
    <group position={position}>
      {/* Main ribbed ceramic barrel-tile roof surface */}
      <mesh geometry={roofGeom} castShadow receiveShadow>
        <meshStandardMaterial
          map={textures.roofTileColor}
          bumpMap={textures.roofTileBump}
          bumpScale={0.055}
          roughness={0.48}
          metalness={0.28}
          envMapIntensity={1.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Warm golden roof rim highlight when hovered/active */}
      {highlighted && (
        <mesh geometry={roofGeom} position={[0, 0.025, 0]}>
          <meshStandardMaterial
            color="#f0c574"
            emissive="#e0a444"
            emissiveIntensity={0.42}
            transparent
            opacity={0.22}
            roughness={0.35}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Timber Eave Fascia & Exposed Rafters (Chuanzi) */}
      {Array.from({ length: rafterCount }).map((_, i) => {
        const rx = -width * 0.42 + (i / (rafterCount - 1)) * (width * 0.84);
        return (
          <mesh key={i} position={[rx, -0.04, 0]} castShadow>
            <boxGeometry args={[0.07, 0.08, depth * 0.92]} />
            <meshStandardMaterial color="#3c2219" roughness={0.62} metalness={0.08} />
          </mesh>
        );
      })}

      {/* Main Roof Ridge Beam (Zhengji) */}
      <mesh position={[0, height + 0.05, 0]} castShadow>
        <boxGeometry args={[width * 0.68, 0.16, 0.2]} />
        <meshStandardMaterial color="#1f2730" roughness={0.46} metalness={0.34} />
      </mesh>

      {/* Ridge Finials (Chiwen bronze ornaments) */}
      <mesh position={[-width * 0.34, height + 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.1, 0.3, 8]} />
        <meshStandardMaterial color="#d4ab60" roughness={0.28} metalness={0.85} />
      </mesh>
      <mesh position={[width * 0.34, height + 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.1, 0.3, 8]} />
        <meshStandardMaterial color="#d4ab60" roughness={0.28} metalness={0.85} />
      </mesh>

      {/* Four Corner Hip Ridges descending to upturned eaves */}
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sz], idx) => {
        const dx = sx * (width * 0.16);
        const dz = sz * (depth * 0.48);
        const diagLen = Math.hypot(dx, height, dz);
        return (
          <mesh
            key={idx}
            position={[sx * width * 0.41, height * 0.52 + eaveFlare * 0.22, sz * depth * 0.24]}
            rotation={[sz * -0.45, 0, sx * 0.28]}
          >
            <boxGeometry args={[0.09, 0.09, diagLen * 0.72]} />
            <meshStandardMaterial color="#27313d" roughness={0.5} metalness={0.28} />
          </mesh>
        );
      })}

      {/* Warm architectural eave under-lighting strip (front, back, sides) */}
      <mesh position={[0, -0.02, depth * 0.45]}>
        <boxGeometry args={[width * 0.9, 0.045, 0.06]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={glowStrength}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, -0.02, -depth * 0.45]}>
        <boxGeometry args={[width * 0.9, 0.045, 0.06]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={glowStrength}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-width * 0.46, -0.01, 0]}>
        <boxGeometry args={[0.06, 0.045, depth * 0.84]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={glowStrength * 0.95}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[width * 0.46, -0.01, 0]}>
        <boxGeometry args={[0.06, 0.045, depth * 0.84]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={glowStrength * 0.95}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

interface MoonGateProps {
  position: [number, number, number];
  rotationY?: number;
  wallWidth?: number;
  wallHeight?: number;
  gateRadius?: number;
}

export function MoonGateWall({
  position,
  rotationY = 0,
  wallWidth = 6.2,
  wallHeight = 3.6,
  gateRadius = 1.25,
}: MoonGateProps) {
  const wallGeom = useMemo(
    () => createMoonGateWallGeometry(wallWidth, wallHeight, gateRadius, 0.42),
    [wallWidth, wallHeight, gateRadius]
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={wallGeom} castShadow receiveShadow>
        <meshStandardMaterial color="#dfd9cb" roughness={0.86} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <boxGeometry args={[wallWidth + 0.12, 0.28, 0.54]} />
        <meshStandardMaterial color="#4f5860" roughness={0.8} metalness={0.08} />
      </mesh>
      <mesh position={[0, gateRadius + 0.16, 0]}>
        <torusGeometry args={[gateRadius + 0.04, 0.075, 12, 42]} />
        <meshStandardMaterial color="#434b52" roughness={0.7} metalness={0.16} />
      </mesh>
      <mesh position={[0, wallHeight + 0.09, 0]} castShadow>
        <boxGeometry args={[wallWidth + 0.28, 0.2, 0.68]} />
        <meshStandardMaterial color="#232c36" roughness={0.56} metalness={0.24} />
      </mesh>
      <pointLight
        position={[0, gateRadius + 0.85, 0]}
        color="#ffca7a"
        intensity={2.0}
        distance={7}
        decay={2}
      />
    </group>
  );
}

interface ScholarRockProps {
  position: [number, number, number];
  scale?: number;
  seed?: number;
}

export function ScholarRock({ position, scale = 1, seed = 1 }: ScholarRockProps) {
  const geom = useMemo(() => createScholarRockGeometry(0.65, seed), [seed]);
  return (
    <group position={position} scale={scale}>
      <mesh geometry={geom} position={[0, 0.42, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#58636b" roughness={0.88} metalness={0.06} />
      </mesh>
      <mesh
        geometry={geom}
        position={[0.38, 0.26, 0.22]}
        scale={[0.62, 0.52, 0.6]}
        rotation={[0.3, 1.1, 0.2]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#4a535a" roughness={0.88} metalness={0.06} />
      </mesh>
    </group>
  );
}
