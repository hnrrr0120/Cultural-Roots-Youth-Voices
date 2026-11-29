import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createStreamRibbonGeometry } from '../../utils/proceduralGeometry';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import { ScholarRock } from './ArchitecturalPrimitives';

export function FlowingStream() {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  // Separate cloned texture so stream UV scroll speed is tuned cleanly
  const flowTex = useMemo(() => {
    const tex = textures.streamFlowMap.clone();
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1.2, 5.5);
    tex.needsUpdate = true;
    return tex;
  }, [textures]);

  const { westStreamGeom, eastStreamGeom, riverbankRocks } = useMemo(() => {
    // 1. West Winding Stream: Waterfall splash pool -> Discover bamboo garden -> under Discover stream bridge -> Moonlight Pool
    const westPoints = [
      new THREE.Vector3(-9.2, -0.14, -11.4),
      new THREE.Vector3(-11.3, -0.14, -8.2),
      new THREE.Vector3(-11.6, -0.14, -4.5),
      new THREE.Vector3(-11.4, -0.14, -1.0), // passes under Discover stream bridge between Moon Gate & Terrace
      new THREE.Vector3(-11.3, -0.14, 3.0),
      new THREE.Vector3(-9.2, -0.15, 5.6),
      new THREE.Vector3(-6.2, -0.15, 5.2), // merges into central Reflecting Pond
    ];
    const westWidths = [2.1, 2.2, 2.0, 1.85, 2.0, 2.3, 2.6];
    const westStreamGeom = createStreamRibbonGeometry(westPoints, westWidths, 84);

    // 2. East & North Winding Stream: Reflecting Pond -> Dialogue waterside pavilion -> under Dialogue bridge -> Create waterside channel
    const eastPoints = [
      new THREE.Vector3(6.4, -0.15, 5.0),
      new THREE.Vector3(10.0, -0.14, 3.8),
      new THREE.Vector3(10.6, -0.14, 1.0),
      new THREE.Vector3(10.45, -0.14, -1.0), // passes right between Moon Gate (9.6) & Dialogue deck (11.15)
      new THREE.Vector3(10.4, -0.14, -3.8),
      new THREE.Vector3(10.0, -0.14, -6.8),
      new THREE.Vector3(7.2, -0.15, -10.0),
      new THREE.Vector3(0.0, -0.15, -10.2), // Create waterside channel under Create StoneBridge
      new THREE.Vector3(-7.0, -0.15, -10.4),
    ];
    const eastWidths = [2.5, 2.1, 1.9, 1.65, 1.85, 2.1, 2.3, 2.4, 2.1];
    const eastStreamGeom = createStreamRibbonGeometry(eastPoints, eastWidths, 96);

    // Natural mossy riverbank boulders tucked organically along the stream bends
    const rocks: Array<{ pos: [number, number, number]; s: number; seed: number }> = [
      { pos: [-10.5, -0.05, -9.8], s: 0.72, seed: 1.1 },
      { pos: [-12.9, -0.04, -6.2], s: 0.85, seed: 2.3 },
      { pos: [-10.2, -0.05, -3.6], s: 0.62, seed: 3.4 },
      { pos: [-12.6, -0.04, 2.4], s: 0.78, seed: 4.5 },
      { pos: [-10.3, -0.05, 7.0], s: 0.86, seed: 5.6 },
      { pos: [-7.4, -0.05, 7.2], s: 0.68, seed: 6.7 },
      { pos: [8.4, -0.05, 5.8], s: 0.78, seed: 7.8 },
      { pos: [11.8, -0.04, 3.2], s: 0.72, seed: 8.9 },
      { pos: [11.9, -0.04, -5.6], s: 0.82, seed: 9.1 },
      { pos: [8.6, -0.05, -11.1], s: 0.75, seed: 2.7 },
      { pos: [3.8, -0.05, -11.4], s: 0.68, seed: 4.1 },
      { pos: [-4.2, -0.05, -11.4], s: 0.72, seed: 6.2 },
    ];

    return { westStreamGeom, eastStreamGeom, riverbankRocks: rocks };
  }, []);

  useFrame((_, delta) => {
    flowTex.offset.y = (flowTex.offset.y - delta * 0.24) % 1;
  });

  return (
    <group>
      {/* Recessed dark riverbeds so shallow stream water has natural depth */}
      <mesh geometry={westStreamGeom} position={[0, -0.18, 0]} scale={[1.04, 1, 1.04]}>
        <meshStandardMaterial color="#0b1721" roughness={0.95} />
      </mesh>
      <mesh geometry={eastStreamGeom} position={[0, -0.18, 0]} scale={[1.04, 1, 1.04]}>
        <meshStandardMaterial color="#0b1721" roughness={0.95} />
      </mesh>

      {/* Flowing Animated Water Surface Ribbons */}
      <mesh geometry={westStreamGeom} receiveShadow>
        <meshPhysicalMaterial
          map={flowTex}
          normalMap={textures.waterNormal}
          normalScale={new THREE.Vector2(0.16, 0.16)}
          color="#16424a"
          roughness={0.12}
          metalness={0.28}
          clearcoat={0.95}
          clearcoatRoughness={0.08}
          envMapIntensity={1.6}
          transparent
          opacity={0.86}
        />
      </mesh>
      <mesh geometry={eastStreamGeom} receiveShadow>
        <meshPhysicalMaterial
          map={flowTex}
          normalMap={textures.waterNormal}
          normalScale={new THREE.Vector2(0.16, 0.16)}
          color="#16424a"
          roughness={0.12}
          metalness={0.28}
          clearcoat={0.95}
          clearcoatRoughness={0.08}
          envMapIntensity={1.6}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Natural Mossy Riverbank Stones */}
      {riverbankRocks.map((rock, idx) => (
        <ScholarRock
          key={idx}
          position={rock.pos}
          scale={rock.s}
          seed={rock.seed}
        />
      ))}
    </group>
  );
}
