import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import { ScholarRock } from './ArchitecturalPrimitives';

const _dummy = new THREE.Object3D();

interface BambooSpec {
  x: number;
  z: number;
  h: number;
  r: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
}

/**
 * Weeping Willow tree with curved limbs and gently swaying hanging fronds.
 */
function WeepingWillow({
  position,
  scale = 1,
  rotationY = 0,
}: {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
}) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const frondsRef = useRef<THREE.Group>(null);

  const { trunkGeom, limbGeoms, frondSpecs } = useMemo(() => {
    const trunkGeom = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.28, 1.0, 0.14),
        new THREE.Vector3(0.12, 2.15, 0.25),
        new THREE.Vector3(-0.08, 3.1, 0.12),
      ]),
      18,
      0.19,
      8,
      false
    );

    const limbPaths = [
      [new THREE.Vector3(0.05, 2.35, 0.2), new THREE.Vector3(-1.15, 3.05, 0.65), new THREE.Vector3(-1.9, 2.85, 1.0)],
      [new THREE.Vector3(0.0, 2.5, 0.18), new THREE.Vector3(1.2, 3.2, 0.45), new THREE.Vector3(1.95, 2.95, 0.75)],
      [new THREE.Vector3(-0.05, 2.85, 0.12), new THREE.Vector3(-0.85, 3.55, -0.95), new THREE.Vector3(-1.55, 3.2, -1.5)],
      [new THREE.Vector3(-0.04, 2.9, 0.14), new THREE.Vector3(0.95, 3.6, -0.85), new THREE.Vector3(1.65, 3.25, -1.35)],
    ];

    const limbGeoms = limbPaths.map(
      (pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.085, 6, false)
    );

    const fronds: Array<{ pos: [number, number, number]; rotY: number; scale: number; phase: number }> = [];
    limbPaths.forEach((pts, bIdx) => {
      const mid = pts[1];
      const tip = pts[2];
      [mid, tip].forEach((anchor, aIdx) => {
        for (let k = 0; k < 4; k++) {
          const ang = (k / 4) * Math.PI * 2 + bIdx;
          fronds.push({
            pos: [
              anchor.x + Math.cos(ang) * 0.42,
              anchor.y - 0.88 - aIdx * 0.12,
              anchor.z + Math.sin(ang) * 0.42,
            ],
            rotY: ang,
            scale: 1.45 + ((k + bIdx) % 3) * 0.24,
            phase: bIdx * 1.1 + k * 0.7,
          });
        }
      });
    });

    return { trunkGeom, limbGeoms, frondSpecs: fronds };
  }, []);

  useFrame(({ clock }) => {
    if (!frondsRef.current) return;
    const t = clock.getElapsedTime();
    frondsRef.current.children.forEach((child, i) => {
      const phase = frondSpecs[i]?.phase ?? 0;
      child.rotation.z = Math.sin(t * 0.9 + phase) * 0.055;
      child.rotation.x = Math.cos(t * 0.75 + phase) * 0.04;
    });
  });

  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      <mesh geometry={trunkGeom} castShadow receiveShadow>
        <meshStandardMaterial
          map={textures.barkColor}
          bumpMap={textures.barkBump}
          bumpScale={0.05}
          color="#46352b"
          roughness={0.86}
        />
      </mesh>
      {limbGeoms.map((g, i) => (
        <mesh key={i} geometry={g} castShadow>
          <meshStandardMaterial color="#423228" roughness={0.86} />
        </mesh>
      ))}
      <group ref={frondsRef}>
        {frondSpecs.map((f, idx) => (
          <group key={idx} position={f.pos} rotation={[0, f.rotY, 0]}>
            <mesh>
              <planeGeometry args={[1.0 * f.scale, 1.85 * f.scale]} />
              <meshStandardMaterial
                map={textures.willowFrond}
                alphaTest={0.28}
                side={THREE.DoubleSide}
                roughness={0.75}
              />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[1.0 * f.scale, 1.85 * f.scale]} />
              <meshStandardMaterial
                map={textures.willowFrond}
                alphaTest={0.28}
                side={THREE.DoubleSide}
                roughness={0.75}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Natural multi-branch East Asian garden tree with botanical foliage or cherry blossom cards.
 */
function NaturalGardenTree({
  position,
  scale = 1,
  rotationY = 0,
  warmTone = false,
  sakura = false,
}: {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
  warmTone?: boolean;
  sakura?: boolean;
}) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const foliageRef = useRef<THREE.InstancedMesh>(null);

  const { trunkGeom, branchGeoms, leafCards } = useMemo(() => {
    const trunkGeom = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.24, 1.1, 0.12),
        new THREE.Vector3(-0.16, 2.4, -0.08),
        new THREE.Vector3(0.12, 3.45, 0.14),
      ]),
      18,
      0.15,
      8,
      false
    );

    const forks = [
      [new THREE.Vector3(0.08, 2.2, 0.04), new THREE.Vector3(-0.85, 2.85, 0.55), new THREE.Vector3(-1.35, 3.25, 0.85)],
      [new THREE.Vector3(-0.08, 2.5, -0.04), new THREE.Vector3(0.95, 3.15, -0.4), new THREE.Vector3(1.5, 3.55, -0.6)],
      [new THREE.Vector3(0.06, 3.1, 0.1), new THREE.Vector3(-0.3, 3.85, -0.75), new THREE.Vector3(-0.55, 4.35, -1.1)],
      [new THREE.Vector3(0.1, 3.25, 0.12), new THREE.Vector3(0.55, 4.05, 0.65), new THREE.Vector3(0.85, 4.5, 0.95)],
    ];

    const branchGeoms = forks.map(
      (pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.072, 6, false)
    );

    const anchors = forks.map((f) => f[2]);
    anchors.push(new THREE.Vector3(0.1, 3.8, 0.1));

    const leafCards: Array<{ pos: [number, number, number]; rot: [number, number, number]; s: number; c: THREE.Color }> = [];
    const count = sakura ? 52 : 42;
    for (let i = 0; i < count; i++) {
      const a = anchors[i % anchors.length];
      const s1 = Math.sin(i * 17.3 + position[0]) * 43758.5453;
      const s2 = Math.sin(i * 31.7 + position[2]) * 23421.631;
      const r1 = (s1 - Math.floor(s1)) - 0.5;
      const r2 = (s2 - Math.floor(s2)) - 0.5;
      const c = new THREE.Color();
      if (sakura) {
        c.setHSL(0.96 + (i % 3) * 0.015, 0.52, 0.72 + (i % 4) * 0.05);
      } else if (warmTone) {
        c.setHSL(0.14 + (i % 4) * 0.025, 0.44, 0.38 + (i % 3) * 0.05);
      } else {
        c.setHSL(0.3 + (i % 4) * 0.02, 0.4, 0.27 + (i % 4) * 0.045);
      }
      leafCards.push({
        pos: [a.x + r1 * 1.45, a.y + r2 * 0.7, a.z + ((r1 + r2) * 0.5) * 1.45],
        rot: [r2 * 1.2, r1 * Math.PI * 2, r1 * 0.8],
        s: 0.95 + (i % 4) * 0.2,
        c,
      });
    }

    return { trunkGeom, branchGeoms, leafCards };
  }, [position, warmTone, sakura]);

  useLayoutEffect(() => {
    if (!foliageRef.current) return;
    leafCards.forEach((lc, i) => {
      _dummy.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
      _dummy.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
      _dummy.scale.setScalar(lc.s);
      _dummy.updateMatrix();
      foliageRef.current!.setMatrixAt(i, _dummy.matrix);
      foliageRef.current!.setColorAt(i, lc.c);
    });
    foliageRef.current.instanceMatrix.needsUpdate = true;
    if (foliageRef.current.instanceColor) foliageRef.current.instanceColor.needsUpdate = true;
    foliageRef.current.computeBoundingSphere();
  }, [leafCards]);

  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      <mesh geometry={trunkGeom} castShadow receiveShadow>
        <meshStandardMaterial
          map={textures.barkColor}
          bumpMap={textures.barkBump}
          bumpScale={0.05}
          color="#3e2d25"
          roughness={0.86}
        />
      </mesh>
      {branchGeoms.map((g, i) => (
        <mesh key={i} geometry={g} castShadow>
          <meshStandardMaterial color="#382820" roughness={0.86} />
        </mesh>
      ))}
      <instancedMesh
        ref={foliageRef}
        args={[undefined, undefined, leafCards.length]}
        castShadow
        receiveShadow
      >
        <planeGeometry args={[1.38, 1.38]} />
        <meshStandardMaterial
          map={sakura ? textures.sakuraBlossom : textures.foliageLeaf}
          alphaTest={0.28}
          side={THREE.DoubleSide}
          roughness={sakura ? 0.58 : 0.68}
          emissive={sakura ? '#c77a86' : '#000000'}
          emissiveIntensity={sakura ? 0.14 : 0}
        />
      </instancedMesh>
    </group>
  );
}

/**
 * Wooden garden bench tucked gently alongside curved walkways.
 */
function GardenBench({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.08, 0.56]} />
        <meshStandardMaterial color="#583424" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.64, -0.22]} rotation={[-0.14, 0, 0]} castShadow>
        <boxGeometry args={[1.65, 0.36, 0.06]} />
        <meshStandardMaterial color="#4f2d1f" roughness={0.58} />
      </mesh>
      {[-0.64, 0.64].map((x, idx) => (
        <mesh key={idx} position={[x, 0.18, 0]} castShadow>
          <boxGeometry args={[0.12, 0.36, 0.48]} />
          <meshStandardMaterial color="#3c434a" roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
}

export function GardenVegetation() {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const bambooStalkRef = useRef<THREE.InstancedMesh>(null);
  const bambooCanopyRef = useRef<THREE.InstancedMesh>(null);
  const reedsRef = useRef<THREE.Group>(null);

  const bambooSpecs = useMemo<BambooSpec[]>(() => {
    const specs: BambooSpec[] = [];
    const addCluster = (cx: number, cz: number, count: number, spreadX: number, spreadZ: number) => {
      for (let i = 0; i < count; i++) {
        const s1 = Math.sin((cx + i) * 12.9898) * 43758.5453;
        const s2 = Math.sin((cz + i * 3) * 78.233) * 23421.631;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        specs.push({
          x: cx + (r1 - 0.5) * spreadX,
          z: cz + (r2 - 0.5) * spreadZ,
          h: 4.8 + ((i * 17) % 10) * 0.36,
          r: 0.05 + (i % 3) * 0.014,
          phase: i * 0.55 + cx * 0.2,
          tiltX: (r1 - 0.5) * 0.08,
          tiltZ: (r2 - 0.5) * 0.08,
        });
      }
    };

    // Asymmetric organic bamboo groves framing Discover, Dialogue, and the Waterfall cliff
    addCluster(-21.2, -5.8, 32, 4.4, 8.8);
    addCluster(-20.8, 5.4, 24, 4.0, 6.6);
    addCluster(-13.8, -14.8, 18, 3.6, 3.6);
    addCluster(21.2, -5.8, 28, 4.2, 8.5);
    addCluster(20.6, 5.2, 24, 4.0, 6.8);
    addCluster(-14.6, -21.2, 26, 6.4, 4.2);
    addCluster(14.6, -21.2, 26, 6.4, 4.2);
    addCluster(0, -25.2, 24, 18.0, 3.0);

    return specs;
  }, []);

  // Flowering shrubs & aquatic reed clusters lining streams and hills
  const { shrubs, reedClusters } = useMemo(() => {
    const shrubs: Array<{ pos: [number, number, number]; s: number; color: string; flower?: string }> = [
      { pos: [-7.2, 0.04, 12.6], s: 0.65, color: '#2d5139', flower: '#eab8b4' },
      { pos: [7.6, 0.04, 12.2], s: 0.72, color: '#345a3d', flower: '#f3d8a8' },
      { pos: [-13.6, 0.04, 8.5], s: 0.85, color: '#2b4d37' },
      { pos: [13.5, 0.04, 8.2], s: 0.8, color: '#395d3e', flower: '#eab8b4' },
      { pos: [-9.8, 0.04, -8.2], s: 0.72, color: '#2f543c' },
      { pos: [9.4, 0.04, -8.6], s: 0.76, color: '#385f40', flower: '#f3d8a8' },
      { pos: [-6.4, 0.04, -12.6], s: 0.62, color: '#2c4f38' },
      { pos: [6.8, 0.04, -12.2], s: 0.68, color: '#33583d', flower: '#eab8b4' },
      { pos: [-15.2, 0.04, -9.4], s: 0.9, color: '#284934' },
      { pos: [15.4, 0.04, -9.2], s: 0.88, color: '#2d523a' },
    ];

    const reedClusters: Array<[number, number, number]> = [
      [-10.4, -0.14, -7.2],
      [-12.6, -0.14, -2.6],
      [-10.1, -0.14, 4.4],
      [7.8, -0.14, 4.8],
      [9.5, -0.14, 2.2],
      [9.4, -0.14, -7.6],
      [4.2, -0.14, -9.8],
      [-4.6, -0.14, -9.8],
    ];

    return { shrubs, reedClusters };
  }, []);

  useLayoutEffect(() => {
    if (!bambooStalkRef.current || !bambooCanopyRef.current) return;
    const color = new THREE.Color();
    bambooSpecs.forEach((_, i) => {
      color.setHSL(0.35 + (i % 5) * 0.012, 0.36, 0.28 + (i % 4) * 0.035);
      bambooStalkRef.current!.setColorAt(i, color);
      color.setHSL(0.34 + (i % 4) * 0.015, 0.4, 0.34 + (i % 3) * 0.04);
      bambooCanopyRef.current!.setColorAt(i, color);
    });
    if (bambooStalkRef.current.instanceColor) bambooStalkRef.current.instanceColor.needsUpdate = true;
    if (bambooCanopyRef.current.instanceColor) bambooCanopyRef.current.instanceColor.needsUpdate = true;
  }, [bambooSpecs]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (bambooStalkRef.current && bambooCanopyRef.current) {
      for (let i = 0; i < bambooSpecs.length; i++) {
        const b = bambooSpecs[i];
        const swayX = Math.sin(t * 0.95 + b.phase) * 0.035 + b.tiltX;
        const swayZ = Math.cos(t * 0.78 + b.phase * 1.3) * 0.03 + b.tiltZ;

        _dummy.position.set(b.x, b.h * 0.5, b.z);
        _dummy.rotation.set(swayX, b.phase, swayZ);
        _dummy.scale.set(b.r, b.h, b.r);
        _dummy.updateMatrix();
        bambooStalkRef.current.setMatrixAt(i, _dummy.matrix);

        _dummy.position.set(
          b.x + Math.sin(swayZ) * b.h * 0.5,
          b.h * 0.9,
          b.z + Math.sin(swayX) * b.h * 0.5
        );
        _dummy.rotation.set(swayX * 1.3, b.phase, swayZ * 1.3);
        _dummy.scale.set(1.5, 1.5, 1.5);
        _dummy.updateMatrix();
        bambooCanopyRef.current.setMatrixAt(i, _dummy.matrix);
      }
      bambooStalkRef.current.instanceMatrix.needsUpdate = true;
      bambooCanopyRef.current.instanceMatrix.needsUpdate = true;
    }

    if (reedsRef.current) {
      reedsRef.current.children.forEach((group, idx) => {
        group.rotation.z = Math.sin(t * 1.25 + idx) * 0.05;
      });
    }
  });

  return (
    <group>
      {/* Graceful Weeping Willows by the Outer Pond & Winding Stream */}
      <WeepingWillow position={[-9.2, 0.02, 8.6]} scale={1.1} rotationY={0.6} />
      <WeepingWillow position={[9.4, 0.02, 8.0]} scale={1.06} rotationY={-0.9} />
      <WeepingWillow position={[11.8, 0.02, -8.8]} scale={1.04} rotationY={2.1} />

      {/* Cherry Blossom (Sakura) Trees Framing the Central Pond & Pavilions */}
      <NaturalGardenTree position={[-10.2, 0.02, 2.8]} scale={0.94} rotationY={0.5} sakura />
      <NaturalGardenTree position={[4.2, 0.02, 7.8]} scale={0.9} rotationY={1.7} sakura />
      <NaturalGardenTree position={[11.2, 0.02, -4.6]} scale={0.95} rotationY={-0.8} sakura />
      <NaturalGardenTree position={[-12.8, 0.04, -7.0]} scale={0.92} rotationY={2.2} sakura />
      <NaturalGardenTree position={[8.6, 0.04, -12.6]} scale={0.98} rotationY={0.3} sakura />

      {/* Natural Multi-Branch Pine & Deciduous Courtyard Trees */}
      <NaturalGardenTree position={[-12.8, 0.05, 15.8]} scale={1.16} rotationY={0.4} warmTone />
      <NaturalGardenTree position={[12.8, 0.05, 15.8]} scale={1.14} rotationY={-0.6} />
      <NaturalGardenTree position={[-14.2, 0.08, -14.8]} scale={1.22} rotationY={1.1} warmTone />
      <NaturalGardenTree position={[13.8, 0.08, -14.8]} scale={1.2} rotationY={2.4} warmTone />
      <NaturalGardenTree position={[-9.0, 0.12, -23.0]} scale={1.28} rotationY={0.8} />
      <NaturalGardenTree position={[9.0, 0.12, -23.0]} scale={1.25} rotationY={1.9} />

      {/* Warm garden tree uplighting */}
      <pointLight position={[-12.6, 1.2, 15.2]} color="#ffbe60" intensity={2.2} distance={10} decay={2} />
      <pointLight position={[12.6, 1.2, 15.2]} color="#ffbe60" intensity={2.2} distance={10} decay={2} />
      <pointLight position={[-10.0, 1.4, 2.6]} color="#ffd5d8" intensity={1.8} distance={8} decay={2} />
      <pointLight position={[11.0, 1.4, -4.4]} color="#ffd5d8" intensity={1.8} distance={8} decay={2} />

      {/* Scattered Fallen Cherry Blossom Petals across the Courtyard Flagstones */}
      {Array.from({ length: 48 }).map((_, idx) => {
        const angle = (idx / 48) * Math.PI * 2 + (idx % 3) * 0.4;
        const rad = 9.4 + (idx % 7) * 1.15;
        return (
          <mesh
            key={`fallen-${idx}`}
            position={[Math.cos(angle) * rad, 0.02, Math.sin(angle) * rad * 0.9]}
            rotation={[-Math.PI / 2, 0, idx * 0.9]}
          >
            <circleGeometry args={[0.065 + (idx % 3) * 0.02, 5]} />
            <meshStandardMaterial color="#e8adb6" roughness={0.7} />
          </mesh>
        );
      })}

      {/* Flowering Shrubs & Ornamental Mossy Rocks */}
      {shrubs.map((sh, i) => (
        <group key={i} position={sh.pos}>
          <mesh scale={[sh.s * 1.2, sh.s * 0.72, sh.s * 1.1]} castShadow receiveShadow>
            <dodecahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={sh.color} roughness={0.88} />
          </mesh>
          {sh.flower &&
            [0, 1.6, 3.2, 4.7].map((a, fIdx) => (
              <mesh
                key={fIdx}
                position={[
                  Math.cos(a) * sh.s * 0.75,
                  sh.s * 0.42,
                  Math.sin(a) * sh.s * 0.7,
                ]}
              >
                <sphereGeometry args={[0.075, 6, 6]} />
                <meshStandardMaterial
                  color={sh.flower}
                  emissive={sh.flower}
                  emissiveIntensity={0.18}
                  roughness={0.6}
                />
              </mesh>
            ))}
        </group>
      ))}

      {/* Ornamental Rock Outcrops forming natural zone transitions */}
      <ScholarRock position={[-13.8, 0, 10.6]} scale={1.1} seed={2.5} />
      <ScholarRock position={[13.6, 0, 10.2]} scale={1.05} seed={4.9} />
      <ScholarRock position={[-8.6, 0, -14.2]} scale={1.15} seed={7.7} />

      {/* Quiet Wooden Garden Benches facing the water */}
      <GardenBench position={[-5.4, 0.04, 11.4]} rotationY={-0.35} />
      <GardenBench position={[5.4, 0.04, 11.4]} rotationY={0.35} />

      {/* Aquatic Reeds along Stream & Pond Banks */}
      <group ref={reedsRef}>
        {reedClusters.map((pos, idx) => (
          <group key={idx} position={pos}>
            {[-0.22, -0.07, 0.09, 0.24].map((ox, rIdx) => (
              <mesh
                key={rIdx}
                position={[ox, 0.42 + (rIdx % 2) * 0.12, (rIdx % 3 - 1) * 0.14]}
                rotation={[(rIdx - 1.5) * 0.08, 0, (rIdx - 1.5) * 0.06]}
              >
                <cylinderGeometry args={[0.01, 0.024, 0.95 + (rIdx % 2) * 0.25, 5]} />
                <meshStandardMaterial color="#3c6642" roughness={0.8} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Instanced Swaying Bamboo Groves */}
      <instancedMesh
        ref={bambooStalkRef}
        args={[undefined, undefined, bambooSpecs.length]}
        frustumCulled={false}
        castShadow
      >
        <cylinderGeometry args={[0.85, 1.0, 1, 6]} />
        <meshStandardMaterial roughness={0.52} metalness={0.06} />
      </instancedMesh>
      <instancedMesh
        ref={bambooCanopyRef}
        args={[undefined, undefined, bambooSpecs.length]}
        frustumCulled={false}
      >
        <planeGeometry args={[1.2, 1.2]} />
        <meshStandardMaterial
          map={textures.bambooLeaf}
          alphaTest={0.3}
          side={THREE.DoubleSide}
          roughness={0.75}
        />
      </instancedMesh>
    </group>
  );
}
