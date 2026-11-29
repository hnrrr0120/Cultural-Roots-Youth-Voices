import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import {
  CurvedPavilionRoof,
  GroundPathLantern,
  PalaceLantern,
  ScholarRock,
  StoneBalustrade,
  StoneGardenLantern,
} from './ArchitecturalPrimitives';

interface CreateZoneProps {
  isHovered: boolean;
  isActive: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}

export function CreateZone({
  isHovered,
  isActive,
  onSelect,
  onHover,
}: CreateZoneProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const highlighted = isHovered || isActive;

  const facadeColumns = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5];

  return (
    <group position={[0, 0, -17.2]}>
      {/* Broad Granite Waterfront Terrace overlooking the reflecting pond */}
      <mesh position={[0, 0.22, 1.2]} receiveShadow castShadow>
        <boxGeometry args={[18.2, 0.44, 9.8]} />
        <meshStandardMaterial
          map={textures.stoneColor}
          bumpMap={textures.stoneBump}
          bumpScale={0.025}
          color="#67717a"
          roughness={0.66}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.1, 6.45]} receiveShadow>
        <boxGeometry args={[13.2, 0.2, 1.0]} />
        <meshStandardMaterial color="#59636c" roughness={0.72} />
      </mesh>

      {/* Carved Granite Waterfront Balustrades flanking the central terrace steps */}
      <StoneBalustrade length={5.2} position={[-6.2, 0.44, 5.85]} />
      <StoneBalustrade length={5.2} position={[6.2, 0.44, 5.85]} />
      <GroundPathLantern position={[-3.3, 0.44, 5.85]} />
      <GroundPathLantern position={[3.3, 0.44, 5.85]} />

      {/* Warm continuous architectural terrace edge light */}
      <mesh position={[0, 0.18, 6.08]}>
        <boxGeometry args={[17.8, 0.055, 0.06]} />
        <meshStandardMaterial
          color="#f4b75f"
          emissive="#eb9e3b"
          emissiveIntensity={highlighted ? 2.2 : 1.3}
        />
      </mesh>

      {/* Warm Illuminated Interior Gallery Stone Floor */}
      <mesh position={[0, 0.45, -0.3]} receiveShadow>
        <boxGeometry args={[15.8, 0.04, 6.2]} />
        <meshStandardMaterial color="#d8c5a3" roughness={0.44} metalness={0.08} />
      </mesh>

      {/* Rear & Side Architectural Gallery Walls */}
      <mesh position={[0, 2.65, -3.3]} castShadow receiveShadow>
        <boxGeometry args={[16.0, 4.4, 0.36]} />
        <meshStandardMaterial color="#2e2621" roughness={0.64} metalness={0.1} />
      </mesh>
      <mesh position={[-7.8, 2.65, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 4.4, 6.0]} />
        <meshStandardMaterial color="#dfd8ca" roughness={0.82} />
      </mesh>
      <mesh position={[7.8, 2.65, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 4.4, 6.0]} />
        <meshStandardMaterial color="#dfd8ca" roughness={0.82} />
      </mesh>

      {/* Tall Satin Rosewood Facade Columns */}
      {facadeColumns.map((x, idx) => (
        <group key={idx} position={[x, 0.44, 2.7]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.22, 0.26, 0.24, 14]} />
            <meshStandardMaterial color="#707a82" roughness={0.72} />
          </mesh>
          <mesh position={[0, 2.15, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.145, 0.165, 4.1, 14]} />
            <meshPhysicalMaterial
              map={textures.woodColor}
              bumpMap={textures.woodBump}
              bumpScale={0.02}
              color="#542c22"
              roughness={0.42}
              metalness={0.08}
              clearcoat={0.42}
            />
          </mesh>
        </group>
      ))}

      {/* Backlit Traditional Lattice Transom Band across the Glass Curtain Facade */}
      {[-6.0, -3.0, 0, 3.0, 6.0].map((x, idx) => (
        <mesh key={idx} position={[x, 4.02, 2.68]}>
          <planeGeometry args={[2.78, 0.68]} />
          <meshStandardMaterial
            map={textures.latticePattern}
            emissive="#f5ba5e"
            emissiveMap={textures.latticePattern}
            emissiveIntensity={0.85}
            roughness={0.45}
          />
        </mesh>
      ))}

      {/* Contemporary Floor-to-Ceiling Glass Gallery Bays */}
      {[-6.0, -3.0, 3.0, 6.0].map((x, idx) => (
        <mesh key={idx} position={[x, 2.05, 2.5]}>
          <planeGeometry args={[2.78, 3.25]} />
          <meshPhysicalMaterial
            color="#fff2d9"
            roughness={0.08}
            metalness={0.1}
            transparent
            opacity={0.18}
            clearcoat={1}
          />
        </mesh>
      ))}

      {/* Three Luminous Contemporary Digital Exhibition Screens */}
      {[
        { x: -4.8, tex: textures.createMuralLeft, w: 3.7, h: 2.4 },
        { x: 0, tex: textures.createMuralCenter, w: 4.4, h: 2.65 },
        { x: 4.8, tex: textures.createMuralRight, w: 3.7, h: 2.4 },
      ].map((mural, idx) => (
        <group key={idx} position={[mural.x, 2.38, -3.02]}>
          <mesh castShadow>
            <boxGeometry args={[mural.w + 0.18, mural.h + 0.18, 0.09]} />
            <meshStandardMaterial color="#2e2720" roughness={0.36} metalness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.055]}>
            <planeGeometry args={[mural.w, mural.h]} />
            <meshStandardMaterial
              map={mural.tex}
              emissive="#f8d89b"
              emissiveMap={mural.tex}
              emissiveIntensity={highlighted ? 1.25 : 0.9}
              roughness={0.32}
            />
          </mesh>
        </group>
      ))}

      {/* Minimalist Collaborative Exhibition Tables */}
      {[-3.4, 0, 3.4].map((x, idx) => (
        <group key={idx} position={[x, 0.47, 0.4]}>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.7, 0.075, 0.94]} />
            <meshStandardMaterial color="#eee4d2" roughness={0.4} metalness={0.08} />
          </mesh>
          <mesh position={[-0.68, 0.2, 0]}>
            <boxGeometry args={[0.08, 0.4, 0.72]} />
            <meshStandardMaterial color="#2e241e" roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[0.68, 0.2, 0]}>
            <boxGeometry args={[0.08, 0.4, 0.72]} />
            <meshStandardMaterial color="#2e241e" roughness={0.5} metalness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Grand Traditional Dark Slate Pitched Roof */}
      <CurvedPavilionRoof
        width={19.4}
        depth={8.6}
        height={2.45}
        eaveFlare={0.56}
        position={[0, 4.62, -0.3]}
        highlighted={highlighted}
        eaveGlowIntensity={1.6}
      />

      {/* Hanging Palace Lanterns along the veranda */}
      <PalaceLantern position={[-6.0, 3.82, 3.05]} scale={0.94} phaseOffset={0.3} />
      <PalaceLantern position={[0, 3.82, 3.05]} scale={1.0} phaseOffset={1.6} />
      <PalaceLantern position={[6.0, 3.82, 3.05]} scale={0.94} phaseOffset={2.8} />

      <StoneGardenLantern position={[-8.2, 0.44, 4.9]} scale={0.86} phaseOffset={0.8} />
      <StoneGardenLantern position={[8.2, 0.44, 4.9]} scale={0.86} phaseOffset={2.1} />
      <ScholarRock position={[-10.2, 0, 2.6]} scale={1.2} seed={3.7} />
      <ScholarRock position={[10.2, 0, 2.6]} scale={1.15} seed={9.2} />

      {/* Warm Interior Museum Gallery Glow Lights */}
      <pointLight
        position={[-4.5, 3.4, 0.4]}
        color="#ffd694"
        intensity={highlighted ? 6.8 : 4.8}
        distance={16}
        decay={2}
      />
      <pointLight
        position={[4.5, 3.4, 0.4]}
        color="#ffd694"
        intensity={highlighted ? 6.8 : 4.8}
        distance={16}
        decay={2}
      />

      <mesh
        position={[0, 2.8, 0]}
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
        <boxGeometry args={[18.4, 6.4, 10.2]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}
