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

export function MainEntrance() {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  const columnXs = [-3.8, -1.75, 1.75, 3.8];

  return (
    <group position={[0, 0, 18.8]}>
      {/* Raised Granite Ceremonial Platform & Stepped Approach */}
      <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
        <boxGeometry args={[11.4, 0.32, 4.8]} />
        <meshStandardMaterial
          map={textures.stoneColor}
          bumpMap={textures.stoneBump}
          bumpScale={0.025}
          color="#636d76"
          roughness={0.68}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.08, 2.85]} receiveShadow castShadow>
        <boxGeometry args={[6.8, 0.16, 1.0]} />
        <meshStandardMaterial color="#59636c" roughness={0.72} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.02, 3.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.08, 0.85]} />
        <meshStandardMaterial color="#4c555e" roughness={0.76} metalness={0.08} />
      </mesh>

      {/* Carved Granite Balustrades flanking the gate platform */}
      <StoneBalustrade length={2.2} position={[-4.5, 0.32, 2.25]} />
      <StoneBalustrade length={2.2} position={[4.5, 0.32, 2.25]} />

      {/* Four Satin-Varnished Rosewood Columns on Carved Stone Drum Plinths */}
      {columnXs.map((x, idx) => (
        <group key={idx} position={[x, 0.32, 0]}>
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.26, 0.32, 0.28, 16]} />
            <meshStandardMaterial color="#727c85" roughness={0.72} metalness={0.1} />
          </mesh>
          <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.19, 3.95, 16]} />
            <meshPhysicalMaterial
              map={textures.woodColor}
              bumpMap={textures.woodBump}
              bumpScale={0.02}
              color="#632d25"
              roughness={0.42}
              metalness={0.08}
              clearcoat={0.45}
              clearcoatRoughness={0.3}
            />
          </mesh>
          <mesh position={[0, 3.98, 0]}>
            <cylinderGeometry args={[0.195, 0.195, 0.11, 16]} />
            <meshStandardMaterial color="#d4aa5f" roughness={0.28} metalness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Upper Timber Lintels & Bracket Beams (Dougong inspired tie beams) */}
      <mesh position={[0, 4.25, 0]} castShadow>
        <boxGeometry args={[8.8, 0.28, 0.46]} />
        <meshStandardMaterial color="#331e18" roughness={0.52} metalness={0.12} />
      </mesh>
      <mesh position={[0, 4.56, 0]} castShadow>
        <boxGeometry args={[8.2, 0.22, 0.38]} />
        <meshStandardMaterial color="#462820" roughness={0.55} metalness={0.1} />
      </mesh>

      {/* Warm Glowing Lattice Side Screens flanking the Gate Portal */}
      {[-2.78, 2.78].map((x, i) => (
        <mesh key={i} position={[x, 2.45, 0]}>
          <boxGeometry args={[1.65, 2.6, 0.08]} />
          <meshStandardMaterial
            map={textures.latticePattern}
            emissive="#f4b354"
            emissiveMap={textures.latticePattern}
            emissiveIntensity={0.65}
            roughness={0.5}
          />
        </mesh>
      ))}

      {/* Ceremonial Project Title Plaque over the Central Bay */}
      <group position={[0, 3.74, 0.3]}>
        <mesh castShadow>
          <boxGeometry args={[3.22, 0.98, 0.09]} />
          <meshStandardMaterial color="#c99f53" roughness={0.3} metalness={0.82} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[3.04, 0.86]} />
          <meshStandardMaterial
            map={textures.plaqueTitle}
            emissive="#e0b261"
            emissiveMap={textures.plaqueTitle}
            emissiveIntensity={0.62}
            roughness={0.38}
          />
        </mesh>
        <mesh position={[0, 0, -0.05]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[3.04, 0.86]} />
          <meshStandardMaterial
            map={textures.plaqueTitle}
            emissive="#e0b261"
            emissiveMap={textures.plaqueTitle}
            emissiveIntensity={0.52}
            roughness={0.38}
          />
        </mesh>
      </group>

      {/* Sweeping Traditional Double-Tier Curved Roof */}
      <CurvedPavilionRoof
        width={10.8}
        depth={5.0}
        height={1.7}
        eaveFlare={0.64}
        position={[0, 4.52, 0]}
        eaveGlowIntensity={1.5}
      />
      <CurvedPavilionRoof
        width={5.8}
        depth={3.4}
        height={1.2}
        eaveFlare={0.44}
        position={[0, 5.6, 0]}
        eaveGlowIntensity={1.2}
      />

      {/* Two Elegant Hanging Palace Lanterns */}
      <PalaceLantern position={[-2.75, 3.65, 0.92]} scale={1.1} phaseOffset={0.1} withLight />
      <PalaceLantern position={[2.75, 3.65, 0.92]} scale={1.1} phaseOffset={1.9} withLight />

      {/* Ground Path Lanterns & Outer Gate Stone Lanterns */}
      <GroundPathLantern position={[-2.4, 0.06, 3.6]} />
      <GroundPathLantern position={[2.4, 0.06, 3.6]} />
      <StoneGardenLantern position={[-4.2, 0, 3.8]} scale={0.92} phaseOffset={0.6} />
      <StoneGardenLantern position={[4.2, 0, 3.8]} scale={0.92} phaseOffset={2.2} />
      <ScholarRock position={[-5.8, 0, 2.9]} scale={0.95} seed={3.1} />
      <ScholarRock position={[5.8, 0, 2.9]} scale={1.0} seed={5.4} />

      {/* Flanking Whitewashed Courtyard Boundary Walls */}
      {[-1, 1].map((dir) => (
        <group key={dir} position={[dir * 8.8, 0, 0]}>
          <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.6, 2.9, 0.38]} />
            <meshStandardMaterial color="#ddd6c7" roughness={0.86} metalness={0.02} />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[6.7, 0.28, 0.5]} />
            <meshStandardMaterial color="#4e5861" roughness={0.8} />
          </mesh>
          <mesh position={[0, 2.98, 0]} castShadow>
            <boxGeometry args={[6.8, 0.2, 0.62]} />
            <meshStandardMaterial color="#232c36" roughness={0.56} metalness={0.24} />
          </mesh>
          <mesh position={[0, 1.6, 0.21]}>
            <torusGeometry args={[0.6, 0.06, 10, 28]} />
            <meshStandardMaterial color="#36241e" roughness={0.62} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
