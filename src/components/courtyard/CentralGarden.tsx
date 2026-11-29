import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gardenTerrainHeightAt } from '../../utils/proceduralGeometry';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import {
  ScholarRock,
  StoneBalustrade,
  StoneGardenLantern,
} from './ArchitecturalPrimitives';
import { ReflectingPond } from './ReflectingPond';
import { SharedRootsTree } from './SharedRootsTree';

interface CentralGardenProps {
  isSoftwareGl: boolean;
}

export function CentralGarden({ isSoftwareGl }: CentralGardenProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  // Sculpted courtyard terrain: dark ink-slate flagstones in the inner plaza transitioning to mossy garden banks & hills outside
  const terrainGeom = useMemo(() => {
    const geom = new THREE.PlaneGeometry(180, 180, 120, 120);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const slateColor = new THREE.Color('#6a7276');
    const mossColor = new THREE.Color('#273d31');
    const bedColor = new THREE.Color('#132428');
    const tmpColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = gardenTerrainHeightAt(x, z);
      const safeY = Number.isFinite(y) ? y : -0.04;
      pos.setY(i, safeY);

      if (safeY < -0.1) {
        tmpColor.copy(bedColor);
      } else {
        const edgeDist = Math.max(Math.abs(x) / 21.5, Math.abs(z) / 22.5);
        const mossBlend = Math.max(0, Math.min(1, (edgeDist - 0.84) / 0.22));
        tmpColor.copy(slateColor).lerp(mossColor, mossBlend);
      }
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    geom.computeBoundingBox();
    geom.computeBoundingSphere();
    return geom;
  }, []);

  const shrubs = useMemo<Array<{ pos: [number, number, number]; s: number; c: string }>>(
    () => [
      { pos: [-2.6, 0.25, 0.7], s: 0.52, c: '#2e4a38' },
      { pos: [2.5, 0.25, 0.9], s: 0.46, c: '#38543d' },
      { pos: [-0.9, 0.25, 2.6], s: 0.5, c: '#284233' },
      { pos: [1.1, 0.25, -2.5], s: 0.54, c: '#33503b' },
      { pos: [-2.4, 0.25, -1.3], s: 0.44, c: '#3d583e' },
    ],
    []
  );

  return (
    <group>
      {/* Dark Ink-Slate Flagstone Courtyard & Outer Mossy Garden Terrain */}
      <mesh geometry={terrainGeom} receiveShadow>
        <meshStandardMaterial
          map={textures.stoneColor}
          bumpMap={textures.stoneBump}
          bumpScale={0.03}
          vertexColors
          roughness={0.76}
          metalness={0.08}
        />
      </mesh>

      {/* Interconnected Moonlit Reflecting Pond with Floating Lanterns, Petals & Koi */}
      <ReflectingPond isSoftwareGl={isSoftwareGl} />

      {/* Carved Granite Waterfront Balustrades flanking the southern pond overlook */}
      <StoneBalustrade length={4.8} position={[-4.8, 0, 8.35]} rotationY={-0.18} />
      <StoneBalustrade length={4.8} position={[4.8, 0, 8.35]} rotationY={0.18} />

      {/* Central Sculpted Circular Garden Island */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, -0.02, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[3.72, 4.02, 0.36, 44]} />
          <meshStandardMaterial color="#4b5358" roughness={0.76} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.19, 0]} receiveShadow>
          <cylinderGeometry args={[3.38, 3.62, 0.14, 44]} />
          <meshStandardMaterial
            map={textures.stoneColor}
            color="#3f4a45"
            roughness={0.86}
            metalness={0.04}
          />
        </mesh>

        {/* Ornamental Taihu Scholar Rocks */}
        <ScholarRock position={[-2.05, 0.22, 1.35]} scale={0.85} seed={1.2} />
        <ScholarRock position={[2.15, 0.22, -1.25]} scale={0.92} seed={2.8} />
        <ScholarRock position={[-1.55, 0.22, -2.0]} scale={0.72} seed={4.1} />

        {/* Low Garden Shrubs around the roots */}
        {shrubs.map((sh, i) => (
          <mesh
            key={i}
            position={sh.pos}
            scale={[sh.s * 1.25, sh.s * 0.72, sh.s * 1.15]}
            castShadow
          >
            <dodecahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={sh.c} roughness={0.88} />
          </mesh>
        ))}

        {/* Four Stone Garden Lanterns */}
        <StoneGardenLantern position={[-2.3, 0.22, 2.3]} scale={0.74} phaseOffset={0.2} />
        <StoneGardenLantern position={[2.3, 0.22, 2.3]} scale={0.74} phaseOffset={1.5} />
        <StoneGardenLantern position={[-2.3, 0.22, -2.3]} scale={0.74} phaseOffset={2.7} />
        <StoneGardenLantern position={[2.3, 0.22, -2.3]} scale={0.74} phaseOffset={3.9} />

        {/* Ancient Tree of Shared Roots with luminous golden roots */}
        <SharedRootsTree />
      </group>
    </group>
  );
}
