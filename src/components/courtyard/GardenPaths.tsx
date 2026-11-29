import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import { StoneBridge } from './StoneBridge';

function CoveredCorridorSegment({
  start,
  end,
}: {
  start: [number, number];
  end: [number, number];
}) {
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const midX = (start[0] + end[0]) * 0.5;
  const midZ = (start[1] + end[1]) * 0.5;
  const postCount = Math.max(2, Math.round(len / 2.5));

  return (
    <group position={[midX, 0, midZ]} rotation={[0, angle, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.0, 0.2, len + 0.35]} />
        <meshStandardMaterial color="#58626a" roughness={0.74} metalness={0.08} />
      </mesh>
      {Array.from({ length: postCount }).map((_, i) => {
        const z = -len * 0.45 + (i / Math.max(1, postCount - 1)) * (len * 0.9);
        return (
          <group key={i} position={[0, 0.2, z]}>
            <mesh position={[-0.82, 1.34, 0]} castShadow>
              <cylinderGeometry args={[0.075, 0.085, 2.68, 10]} />
              <meshStandardMaterial color="#4e2a20" roughness={0.48} />
            </mesh>
            <mesh position={[0.82, 1.34, 0]} castShadow>
              <cylinderGeometry args={[0.075, 0.085, 2.68, 10]} />
              <meshStandardMaterial color="#4e2a20" roughness={0.48} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[-0.64, 3.06, 0]} rotation={[0, 0, 0.36]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 0.1, len + 0.5]} />
        <meshStandardMaterial color="#242e39" roughness={0.5} metalness={0.28} />
      </mesh>
      <mesh position={[0.64, 3.06, 0]} rotation={[0, 0, -0.36]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 0.1, len + 0.5]} />
        <meshStandardMaterial color="#242e39" roughness={0.5} metalness={0.28} />
      </mesh>
      <mesh position={[0, 3.34, 0]}>
        <boxGeometry args={[0.14, 0.12, len + 0.55]} />
        <meshStandardMaterial color="#1b232c" roughness={0.48} />
      </mesh>
      <mesh position={[0, 2.78, 0]}>
        <boxGeometry args={[1.28, 0.035, len * 0.96]} />
        <meshStandardMaterial color="#f4b75f" emissive="#eb9e3b" emissiveIntensity={1.0} />
      </mesh>
    </group>
  );
}

interface SteppingStone {
  pos: [number, number, number];
  rotY: number;
  rx: number;
  rz: number;
}

function sampleSteppingPath(
  points: THREE.Vector3[],
  count: number,
  width = 1.05,
  depth = 0.72
): SteppingStone[] {
  const curve = new THREE.CatmullRomCurve3(points);
  const stones: SteppingStone[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const jitter = Math.sin(i * 2.3) * 0.12;
    stones.push({
      pos: [pt.x + jitter, pt.y, pt.z],
      rotY: Math.atan2(tangent.x, tangent.z) + Math.sin(i * 1.7) * 0.06,
      rx: width * (0.9 + (i % 3) * 0.06),
      rz: depth * (0.9 + ((i + 1) % 2) * 0.08),
    });
  }
  return stones;
}

export function GardenPaths() {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  // Curved natural stone & stepping-stone pathways connecting all zones & garden benches
  const steppingStones = useMemo(() => {
    const entranceToPond = sampleSteppingPath(
      [
        new THREE.Vector3(0, 0.0, 16.4),
        new THREE.Vector3(0.28, 0.0, 13.4),
        new THREE.Vector3(-0.22, 0.0, 10.4),
        new THREE.Vector3(0, 0.0, 7.8),
      ],
      12,
      1.32,
      0.84
    );

    const outerEntrance = sampleSteppingPath(
      [
        new THREE.Vector3(0, 0.0, 22.6),
        new THREE.Vector3(-0.18, 0.0, 25.0),
        new THREE.Vector3(0.15, 0.0, 27.6),
      ],
      7,
      1.6,
      0.92
    );

    const westBenchCurve = sampleSteppingPath(
      [
        new THREE.Vector3(-1.2, 0.0, 13.8),
        new THREE.Vector3(-3.4, 0.0, 12.8),
        new THREE.Vector3(-5.2, 0.0, 11.9),
      ],
      6,
      0.78,
      0.58
    );

    const eastBenchCurve = sampleSteppingPath(
      [
        new THREE.Vector3(1.2, 0.0, 13.8),
        new THREE.Vector3(3.4, 0.0, 12.8),
        new THREE.Vector3(5.2, 0.0, 11.9),
      ],
      6,
      0.78,
      0.58
    );

    const northIslandToCreate = sampleSteppingPath(
      [
        new THREE.Vector3(0, 0.0, -7.2),
        new THREE.Vector3(0.16, 0.0, -7.9),
        new THREE.Vector3(0, 0.0, -8.6),
      ],
      4,
      1.25,
      0.75
    );

    // Scenic curved Northwest path: Discover -> Waterfall overlook -> Create Terrace
    const northwestGardenPath = sampleSteppingPath(
      [
        new THREE.Vector3(-14.6, 0.0, -5.6),
        new THREE.Vector3(-13.8, 0.0, -9.2),
        new THREE.Vector3(-11.8, 0.0, -13.6),
        new THREE.Vector3(-9.2, 0.0, -14.8),
      ],
      13,
      0.86,
      0.66
    );

    // Scenic curved Northeast path: Dialogue -> Willow bank -> Create Terrace
    const northeastGardenPath = sampleSteppingPath(
      [
        new THREE.Vector3(14.0, 0.0, -5.4),
        new THREE.Vector3(12.8, 0.0, -9.4),
        new THREE.Vector3(11.0, 0.0, -12.6),
        new THREE.Vector3(9.0, 0.0, -14.4),
      ],
      13,
      0.86,
      0.66
    );

    // Short stone thresholds bridging Moon Gates to pond bridges
    const gateThresholds: SteppingStone[] = [
      { pos: [-9.2, 0.01, -1.0], rotY: 0, rx: 1.05, rz: 1.45 },
      { pos: [9.25, 0.01, -1.0], rotY: 0, rx: 0.95, rz: 1.45 },
    ];

    return [
      ...entranceToPond,
      ...outerEntrance,
      ...westBenchCurve,
      ...eastBenchCurve,
      ...northIslandToCreate,
      ...northwestGardenPath,
      ...northeastGardenPath,
      ...gateThresholds,
    ];
  }, []);

  return (
    <group>
      {/* Curved Stepping-Stone & Natural Flagstone Garden Pathways */}
      {steppingStones.map((stone, i) => (
        <mesh
          key={i}
          position={stone.pos}
          rotation={[0, stone.rotY, 0]}
          scale={[stone.rx, 1, stone.rz]}
          receiveShadow
          castShadow
        >
          <cylinderGeometry args={[0.78, 0.84, 0.09, 10]} />
          <meshStandardMaterial
            map={textures.stoneColor}
            bumpMap={textures.stoneBump}
            bumpScale={0.025}
            color="#6b747c"
            roughness={0.76}
            metalness={0.08}
          />
        </mesh>
      ))}

      {/* Curved Stone Garden Bridges Spanning the Reflecting Pond & Flowing Streams */}
      <StoneBridge position={[0, -0.06, 5.5]} rotationY={Math.PI / 2} span={4.5} width={1.9} />
      <StoneBridge position={[0, -0.06, -5.2]} rotationY={Math.PI / 2} span={4.3} width={1.85} />
      <StoneBridge position={[-5.9, -0.06, -1.0]} rotationY={0} span={4.9} width={1.8} />
      <StoneBridge position={[6.2, -0.06, -1.0]} rotationY={0} span={5.2} width={1.8} />
      <StoneBridge
        position={[-11.4, -0.06, -1.0]}
        rotationY={0}
        span={3.2}
        width={1.7}
        archHeight={0.42}
        withLanterns={false}
      />
      <StoneBridge
        position={[10.45, -0.06, -1.0]}
        rotationY={0}
        span={2.6}
        width={1.7}
        archHeight={0.36}
        withLanterns={false}
      />
      <StoneBridge
        position={[0, -0.06, -10.1]}
        rotationY={Math.PI / 2}
        span={3.4}
        width={2.2}
        archHeight={0.42}
      />

      {/* Covered Wooden Garden Corridors Linking Main Entrance to Discover & Dialogue Wings */}
      <CoveredCorridorSegment start={[-5.6, 16.4]} end={[-11.0, 12.2]} />
      <CoveredCorridorSegment start={[-11.0, 12.2]} end={[-14.0, 6.6]} />
      <CoveredCorridorSegment start={[5.6, 16.4]} end={[11.0, 12.2]} />
      <CoveredCorridorSegment start={[11.0, 12.2]} end={[14.0, 6.6]} />
    </group>
  );
}
