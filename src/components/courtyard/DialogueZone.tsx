import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import {
  CurvedPavilionRoof,
  MoonGateWall,
  PalaceLantern,
  ScholarRock,
  StoneGardenLantern,
} from './ArchitecturalPrimitives';

interface DialogueZoneProps {
  isHovered: boolean;
  isActive: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}

export function DialogueZone({
  isHovered,
  isActive,
  onSelect,
  onHover,
}: DialogueZoneProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const highlighted = isHovered || isActive;

  const columnPositions = useMemo(() => {
    const pts: Array<[number, number]> = [];
    const r = 3.45;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  }, []);

  const seats = useMemo(() => {
    const list: Array<{ x: number; z: number; rotY: number }> = [];
    const count = 8;
    const r = 2.05;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      list.push({
        x: Math.cos(a) * r,
        z: Math.sin(a) * r,
        rotY: -a + Math.PI / 2,
      });
    }
    return list;
  }, []);

  return (
    <group position={[15.8, 0, -1]}>
      {/* Moon Gate Threshold Wall on pond-facing western approach */}
      <MoonGateWall
        position={[-6.2, 0, 0]}
        rotationY={-Math.PI / 2}
        wallWidth={8.0}
        wallHeight={3.7}
        gateRadius={1.32}
      />

      {/* Waterside Octagonal Timber Deck cantilevered over stone piers */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[4.35, 4.55, 0.38, 8]} />
        <meshPhysicalMaterial
          map={textures.woodColor}
          bumpMap={textures.woodBump}
          bumpScale={0.02}
          color="#5c3e2e"
          roughness={0.5}
          metalness={0.08}
          clearcoat={0.3}
        />
      </mesh>
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[4.65, 4.85, 0.16, 8]} />
        <meshStandardMaterial color="#58636c" roughness={0.76} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.38, 4.54, 32]} />
        <meshStandardMaterial
          color="#f4b75f"
          emissive="#eb9e3b"
          emissiveIntensity={highlighted ? 2.2 : 1.15}
          side={2}
        />
      </mesh>

      {/* Open-sided Pavilion Timber Columns & Perimeter Meirenkao Railings (except west entrance bay) */}
      {columnPositions.map(([x, z], idx) => (
        <group key={idx} position={[x, 0.4, z]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.19, 0.23, 0.16, 12]} />
            <meshStandardMaterial color="#707a82" roughness={0.74} />
          </mesh>
          <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.12, 0.14, 3.4, 14]} />
            <meshPhysicalMaterial
              map={textures.woodColor}
              bumpMap={textures.woodBump}
              bumpScale={0.02}
              color="#5d3326"
              roughness={0.44}
              metalness={0.08}
              clearcoat={0.4}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle wooden perimeter rail segments along outer sides */}
      {[0, 1, 2, 5, 6, 7].map((idx) => {
        const p1 = columnPositions[idx];
        const p2 = columnPositions[(idx + 1) % 8];
        const mx = (p1[0] + p2[0]) * 0.5;
        const mz = (p1[1] + p2[1]) * 0.5;
        const segLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const rot = Math.atan2(p2[0] - p1[0], p2[1] - p1[1]);
        return (
          <group key={idx} position={[mx, 0.72, mz]} rotation={[0, rot, 0]}>
            <mesh position={[0, 0.22, 0]}>
              <boxGeometry args={[0.08, 0.08, segLen * 0.92]} />
              <meshStandardMaterial color="#4a281f" roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.05, 0]}>
              <boxGeometry args={[0.06, 0.45, segLen * 0.88]} />
              <meshStandardMaterial color="#3c2119" roughness={0.62} />
            </mesh>
          </group>
        );
      })}

      {/* Double-Tier Sweeping Pavilion Roof */}
      <CurvedPavilionRoof
        width={9.6}
        depth={9.6}
        height={1.65}
        eaveFlare={0.62}
        position={[0, 3.82, 0]}
        highlighted={highlighted}
        eaveGlowIntensity={1.45}
      />
      <CurvedPavilionRoof
        width={5.6}
        depth={5.6}
        height={1.35}
        eaveFlare={0.46}
        position={[0, 5.1, 0]}
        highlighted={highlighted}
        eaveGlowIntensity={1.25}
      />

      {/* Circular Dialogue Seating Arrangement */}
      <group position={[0, 0.41, 0]}>
        <mesh position={[0, 0.29, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.84, 0.76, 0.08, 24]} />
          <meshPhysicalMaterial
            color="#4a2e21"
            roughness={0.38}
            metalness={0.12}
            clearcoat={0.45}
          />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.36, 0.44, 0.24, 16]} />
          <meshStandardMaterial color="#2c1d16" roughness={0.62} />
        </mesh>
        {/* Central Warm Glowing Table Lantern + Ceramic Tea Cups */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.13, 0.16, 0.24, 12]} />
          <meshStandardMaterial
            color="#ffe8b0"
            emissive="#f6ac44"
            emissiveIntensity={1.85}
            roughness={0.32}
          />
        </mesh>
        {[0, 1.57, 3.14, 4.71].map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 0.46, 0.37, Math.sin(a) * 0.46]}>
            <cylinderGeometry args={[0.045, 0.035, 0.06, 10]} />
            <meshPhysicalMaterial color="#8ec2ad" roughness={0.2} clearcoat={0.8} />
          </mesh>
        ))}

        {/* Eight Curved Timber & Warm Ivory Cushion Seats */}
        {seats.map((seat, idx) => (
          <group key={idx} position={[seat.x, 0, seat.z]} rotation={[0, seat.rotY, 0]}>
            <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.82, 0.12, 0.46]} />
              <meshStandardMaterial color="#4a2f23" roughness={0.5} metalness={0.1} />
            </mesh>
            <mesh position={[0, 0.29, 0]}>
              <boxGeometry args={[0.72, 0.075, 0.38]} />
              <meshStandardMaterial color="#dfd4bf" roughness={0.86} />
            </mesh>
            <mesh position={[-0.3, 0.09, 0]}>
              <boxGeometry args={[0.08, 0.18, 0.38]} />
              <meshStandardMaterial color="#2e1e17" roughness={0.68} />
            </mesh>
            <mesh position={[0.3, 0.09, 0]}>
              <boxGeometry args={[0.08, 0.18, 0.38]} />
              <meshStandardMaterial color="#2e1e17" roughness={0.68} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Four Hanging Silk Lanterns */}
      <PalaceLantern position={[-2.3, 3.25, -2.3]} scale={0.88} phaseOffset={0.4} />
      <PalaceLantern position={[2.3, 3.25, -2.3]} scale={0.88} phaseOffset={1.3} />
      <PalaceLantern position={[-2.3, 3.25, 2.3]} scale={0.88} phaseOffset={2.2} />
      <PalaceLantern position={[2.3, 3.25, 2.3]} scale={0.88} phaseOffset={3.1} />

      <StoneGardenLantern position={[-4.2, 0, -3.8]} scale={0.82} phaseOffset={1.1} />
      <StoneGardenLantern position={[-4.2, 0, 3.8]} scale={0.82} phaseOffset={2.9} />
      <ScholarRock position={[4.8, 0, -2.8]} scale={1.05} seed={6.3} />
      <ScholarRock position={[4.5, 0, 3.4]} scale={0.92} seed={8.4} />

      <pointLight
        position={[0, 2.8, 0]}
        color="#ffd282"
        intensity={highlighted ? 6.2 : 3.8}
        distance={15}
        decay={2}
      />

      <mesh
        position={[0, 2.4, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[8.8, 5.6, 8.8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}
