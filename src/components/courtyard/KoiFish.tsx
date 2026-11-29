import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface KoiSpec {
  radiusX: number;
  radiusZ: number;
  speed: number;
  phase: number;
  color: string;
  accent: string;
  scale: number;
}

const KOI_LIST: KoiSpec[] = [
  { radiusX: 5.2, radiusZ: 4.4, speed: 0.24, phase: 0.0, color: '#e6633e', accent: '#f7f2ea', scale: 1.0 },
  { radiusX: 5.5, radiusZ: 4.7, speed: 0.22, phase: 0.38, color: '#f2b749', accent: '#f7f2ea', scale: 0.88 },
  { radiusX: 6.4, radiusZ: 5.2, speed: -0.19, phase: 1.6, color: '#f7f2ea', accent: '#d9482e', scale: 1.05 },
  { radiusX: 6.1, radiusZ: 4.9, speed: -0.21, phase: 2.1, color: '#e87d3e', accent: '#232629', scale: 0.84 },
  { radiusX: 4.8, radiusZ: 6.2, speed: 0.2, phase: 3.1, color: '#f2c15a', accent: '#e36339', scale: 0.96 },
  { radiusX: 7.2, radiusZ: 5.4, speed: 0.17, phase: 4.3, color: '#d94e32', accent: '#f5efe6', scale: 1.1 },
  { radiusX: 5.8, radiusZ: 6.5, speed: -0.18, phase: 5.1, color: '#f4ece1', accent: '#e37b3b', scale: 0.9 },
];

export function KoiFish() {
  const fishRefs = useRef<Array<THREE.Group | null>>([]);
  const tailRefs = useRef<Array<THREE.Mesh | null>>([]);

  const bodyGeom = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.11, 10, 8);
    geom.scale(0.65, 0.55, 2.35);
    return geom;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    for (let i = 0; i < KOI_LIST.length; i++) {
      const k = KOI_LIST[i];
      const group = fishRefs.current[i];
      if (!group) continue;

      const angle = t * k.speed + k.phase;
      const x = Math.cos(angle) * k.radiusX + Math.sin(angle * 2) * 0.45;
      const z = Math.sin(angle) * k.radiusZ + Math.cos(angle * 2) * 0.35;

      // Tangent direction for smooth heading alignment
      const eps = 0.02 * Math.sign(k.speed);
      const nx = Math.cos(angle + eps) * k.radiusX + Math.sin((angle + eps) * 2) * 0.45;
      const nz = Math.sin(angle + eps) * k.radiusZ + Math.cos((angle + eps) * 2) * 0.35;
      const heading = Math.atan2(nx - x, nz - z);

      group.position.set(x, -0.24 + Math.sin(t * 1.4 + i) * 0.02, z);
      group.rotation.y = heading;

      const tail = tailRefs.current[i];
      if (tail) {
        tail.rotation.y = Math.sin(t * 7.5 + i * 1.7) * 0.38;
      }
    }
  });

  return (
    <group>
      {KOI_LIST.map((koi, idx) => (
        <group
          key={idx}
          ref={(el) => {
            fishRefs.current[idx] = el;
          }}
          scale={koi.scale}
        >
          {/* Tapered Koi Body */}
          <mesh geometry={bodyGeom}>
            <meshStandardMaterial color={koi.color} roughness={0.28} metalness={0.12} />
          </mesh>
          {/* Dorsal Accent Patch */}
          <mesh position={[0, 0.045, 0.06]} scale={[0.45, 0.28, 0.9]}>
            <sphereGeometry args={[0.1, 8, 6]} />
            <meshStandardMaterial color={koi.accent} roughness={0.35} />
          </mesh>
          {/* Articulated Tail Fin */}
          <mesh
            ref={(el) => {
              tailRefs.current[idx] = el;
            }}
            position={[0, 0, -0.28]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <coneGeometry args={[0.08, 0.18, 4]} />
            <meshStandardMaterial
              color={koi.accent}
              roughness={0.4}
              transparent
              opacity={0.88}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
