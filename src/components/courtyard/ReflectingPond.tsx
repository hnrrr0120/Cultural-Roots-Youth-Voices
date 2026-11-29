import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { createOrganicPondGeometry } from '../../utils/proceduralGeometry';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import { ScholarRock } from './ArchitecturalPrimitives';
import { KoiFish } from './KoiFish';

interface ReflectingPondProps {
  isSoftwareGl: boolean;
}

export function ReflectingPond({ isSoftwareGl }: ReflectingPondProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const waterMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const floatLanternsRef = useRef<THREE.Group>(null);

  const { pondGeom, islandCurbGeom, pondCurbGeom, lotusPositions, shoreRocks, floatingLanterns, floatingPetals } =
    useMemo(() => {
      const pondGeom = createOrganicPondGeometry(72);

      const islandPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const r = 3.72 + Math.sin(a * 3) * 0.18;
        islandPts.push(new THREE.Vector3(Math.cos(a) * r, -0.05, Math.sin(a) * r));
      }
      const islandCurbGeom = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(islandPts, true),
        72,
        0.045,
        6,
        true
      );

      const pondPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const rx = 9.0 + Math.sin(a * 2) * 0.8 + Math.cos(a * 3) * 0.45;
        const rz = 7.6 + Math.cos(a * 2) * 0.65 - Math.sin(a * 3) * 0.35;
        pondPts.push(new THREE.Vector3(Math.cos(a) * rx, -0.06, Math.sin(a) * rz));
      }
      const pondCurbGeom = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pondPts, true),
        96,
        0.05,
        6,
        true
      );

      const lotusPositions: Array<[number, number, number]> = [
        [-4.6, -0.14, 2.4],
        [-5.2, -0.14, 3.0],
        [-4.2, -0.14, 3.3],
        [4.9, -0.14, -2.6],
        [5.5, -0.14, -2.0],
        [4.4, -0.14, -3.2],
        [2.6, -0.14, 4.9],
        [-2.8, -0.14, -4.6],
        [-6.2, -0.14, -2.9],
        [6.1, -0.14, 2.2],
        [-5.9, -0.14, 3.9],
        [5.7, -0.14, -3.8],
      ];

      // Small warm glowing floating candle lanterns drifting on the pond surface
      const floatingLanterns: Array<[number, number, number]> = [
        [-4.2, -0.13, 4.1],
        [-6.6, -0.13, 1.5],
        [4.5, -0.13, 3.7],
        [6.7, -0.13, -1.9],
        [-3.8, -0.13, -4.2],
        [3.4, -0.13, -4.5],
        [-1.8, -0.13, 5.1],
        [1.9, -0.13, 5.6],
      ];

      // Scattered pale cherry blossom petals floating on the dark jade pond
      const floatingPetals: Array<{ pos: [number, number, number]; rot: number; s: number }> = [];
      for (let i = 0; i < 42; i++) {
        const a = (i / 42) * Math.PI * 2 + (i % 5) * 0.4;
        const r = 4.2 + ((i * 29) % 10) * 0.34;
        floatingPetals.push({
          pos: [Math.cos(a) * r, -0.145, Math.sin(a) * r * 0.84],
          rot: i * 1.1,
          s: 0.065 + (i % 3) * 0.025,
        });
      }

      // Natural shoreline boulders framing the organic pond banks
      const shoreRocks: Array<{ pos: [number, number, number]; s: number; seed: number }> = [];
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2 + 0.16;
        if (Math.abs(Math.sin(a)) < 0.28 || Math.abs(Math.cos(a)) < 0.26) continue;
        const rx = 9.25 + Math.sin(a * 2) * 0.8 + Math.cos(a * 3) * 0.45;
        const rz = 7.85 + Math.cos(a * 2) * 0.65 - Math.sin(a * 3) * 0.35;
        shoreRocks.push({
          pos: [Math.cos(a) * rx, -0.08, Math.sin(a) * rz],
          s: 0.6 + (i % 3) * 0.22,
          seed: i * 1.7 + 0.5,
        });
      }

      return {
        pondGeom,
        islandCurbGeom,
        pondCurbGeom,
        lotusPositions,
        shoreRocks,
        floatingLanterns,
        floatingPetals,
      };
    }, []);

  useFrame(({ clock }, delta) => {
    textures.waterNormal.offset.x = (textures.waterNormal.offset.x + delta * 0.02) % 1;
    textures.waterNormal.offset.y = (textures.waterNormal.offset.y + delta * 0.015) % 1;

    if (floatLanternsRef.current) {
      const t = clock.getElapsedTime();
      floatLanternsRef.current.children.forEach((child, idx) => {
        child.position.y = -0.13 + Math.sin(t * 1.5 + idx * 1.1) * 0.012;
        child.rotation.y = Math.sin(t * 0.4 + idx) * 0.25;
      });
    }
  });

  return (
    <group>
      {/* Deep Dark Jade-Teal Reflecting Pool Basin */}
      <mesh geometry={pondGeom} position={[0, -0.48, 0]} receiveShadow>
        <meshStandardMaterial color="#071519" roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Reflective Animated Water Surface */}
      <mesh geometry={pondGeom} position={[0, -0.16, 0]} receiveShadow>
        {isSoftwareGl ? (
          <meshPhysicalMaterial
            ref={waterMatRef}
            color="#0e292e"
            roughness={0.06}
            metalness={0.44}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            normalMap={textures.waterNormal}
            normalScale={new THREE.Vector2(0.14, 0.14)}
            envMapIntensity={1.8}
            transparent
            opacity={0.9}
          />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.72}
            mixStrength={1.7}
            roughness={0.12}
            depthScale={0.9}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0d262b"
            metalness={0.45}
            mirror={0.68}
            normalMap={textures.waterNormal}
            normalScale={new THREE.Vector2(0.08, 0.08)}
          />
        )}
      </mesh>

      {/* Subtle Warm Shoreline Amber Glow */}
      <mesh geometry={islandCurbGeom}>
        <meshStandardMaterial
          color="#f4b55c"
          emissive="#eb9e3b"
          emissiveIntensity={1.1}
          roughness={0.32}
        />
      </mesh>
      <mesh geometry={pondCurbGeom}>
        <meshStandardMaterial
          color="#e8a248"
          emissive="#db8d32"
          emissiveIntensity={0.65}
          roughness={0.38}
        />
      </mesh>

      {/* Organic Shoreline Stones */}
      {shoreRocks.map((rock, idx) => (
        <ScholarRock key={idx} position={rock.pos} scale={rock.s} seed={rock.seed} />
      ))}

      {/* Floating Lotus Leaves & Blossoms */}
      {lotusPositions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh rotation={[-Math.PI / 2, 0, i * 0.7]}>
            <circleGeometry args={[0.38 + (i % 3) * 0.08, 16]} />
            <meshStandardMaterial color="#2b523d" roughness={0.74} metalness={0.06} />
          </mesh>
          {i % 2 === 0 && (
            <mesh position={[0.04, 0.055, 0.02]}>
              <coneGeometry args={[0.095, 0.13, 7]} />
              <meshStandardMaterial
                color="#f8dcd7"
                emissive="#ecaaa0"
                emissiveIntensity={0.32}
                roughness={0.46}
              />
            </mesh>
          )}
        </group>
      ))}

      {/* Warm Glowing Floating Water Lanterns */}
      <group ref={floatLanternsRef}>
        {floatingLanterns.map((pos, idx) => (
          <group key={idx} position={pos}>
            <mesh position={[0, 0.01, 0]}>
              <cylinderGeometry args={[0.14, 0.16, 0.03, 8]} />
              <meshStandardMaterial color="#3c261c" roughness={0.65} />
            </mesh>
            <mesh position={[0, 0.075, 0]}>
              <boxGeometry args={[0.11, 0.11, 0.11]} />
              <meshStandardMaterial
                color="#ffefc9"
                emissive="#f6b24d"
                emissiveIntensity={2.3}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Floating Cherry Blossom Petals on Water Surface */}
      {floatingPetals.map((p, idx) => (
        <mesh key={idx} position={p.pos} rotation={[-Math.PI / 2, 0, p.rot]}>
          <circleGeometry args={[p.s, 6]} />
          <meshStandardMaterial
            color="#f0bec6"
            emissive="#d98d9a"
            emissiveIntensity={0.18}
            roughness={0.6}
          />
        </mesh>
      ))}

      {/* Animated Koi Fish swimming gently below the Moonlight Pool */}
      <KoiFish />
    </group>
  );
}
