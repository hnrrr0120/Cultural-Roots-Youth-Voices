import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from '../../utils/proceduralTextures';

const FIREFLY_COUNT = 75;
const PETAL_COUNT = 70;

export function AtmosphericMist() {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  const mistGroupRef = useRef<THREE.Group>(null);
  const firefliesRef = useRef<THREE.Points>(null);
  const petalsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Floating fireflies hovering gently above the winding stream & pond reeds
  const { fireflyGeo, seeds, petalSeeds } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(FIREFLY_COUNT * 3);
    const seedArr = new Float32Array(FIREFLY_COUNT * 3);

    for (let i = 0; i < FIREFLY_COUNT; i++) {
      const s1 = Math.sin(i * 19.71) * 43758.5453;
      const s2 = Math.sin(i * 43.13) * 23421.631;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);

      const angle = r1 * Math.PI * 2;
      const radius = 4.5 + r2 * 11.5;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius * 0.9 - 1.0;
      const y = 0.35 + ((i * 37) % 100) / 48;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      seedArr[i * 3] = x;
      seedArr[i * 3 + 1] = y;
      seedArr[i * 3 + 2] = z;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Drifting pale pink sakura petals floating softly across the moonlit courtyard
    const pSeeds: Array<{ x: number; y: number; z: number; speed: number; phase: number }> = [];
    for (let i = 0; i < PETAL_COUNT; i++) {
      const s1 = Math.sin(i * 31.7) * 43758.5453;
      const s2 = Math.sin(i * 67.3) * 23421.631;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      pSeeds.push({
        x: (r1 - 0.5) * 26,
        y: 0.4 + ((i * 23) % 50) * 0.12,
        z: (r2 - 0.5) * 26,
        speed: 0.25 + (i % 5) * 0.06,
        phase: i * 0.85,
      });
    }

    return { fireflyGeo: geo, seeds: seedArr, petalSeeds: pSeeds };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (mistGroupRef.current) {
      mistGroupRef.current.children.forEach((child, idx) => {
        child.position.x = Math.sin(t * 0.075 + idx * 1.4) * 3.5 + (idx - 2) * 7.5;
        child.position.z = Math.cos(t * 0.055 + idx * 1.1) * 2.2 - 3.5 + (idx % 3 - 1) * 6;
      });
    }

    if (firefliesRef.current) {
      const posAttr = firefliesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < FIREFLY_COUNT; i++) {
        const bx = seeds[i * 3];
        const by = seeds[i * 3 + 1];
        const bz = seeds[i * 3 + 2];
        posAttr.setXYZ(
          i,
          bx + Math.sin(t * 0.65 + i * 1.1) * 0.55,
          by + Math.sin(t * 1.1 + i * 0.7) * 0.28,
          bz + Math.cos(t * 0.55 + i * 0.9) * 0.55
        );
      }
      posAttr.needsUpdate = true;
    }

    if (petalsRef.current) {
      for (let i = 0; i < PETAL_COUNT; i++) {
        const p = petalSeeds[i];
        const fall = (p.y - t * p.speed) % 6.2;
        const y = fall < 0.05 ? fall + 6.2 : fall;
        dummy.position.set(
          p.x + Math.sin(t * 0.8 + p.phase) * 0.85,
          y,
          p.z + Math.cos(t * 0.7 + p.phase) * 0.85
        );
        dummy.rotation.set(t * 0.9 + p.phase, t * 0.6 + p.phase, Math.sin(t + p.phase));
        dummy.scale.set(0.08, 0.055, 0.08);
        dummy.updateMatrix();
        petalsRef.current.setMatrixAt(i, dummy.matrix);
      }
      petalsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  // Soft volumetric moonlit shafts slanting gently through the garden canopy
  const moonRays: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number] }> = [
    { pos: [-8.5, 6.5, -5.5], rot: [0.22, 0.25, -0.26], scale: [6.5, 15] },
    { pos: [7.8, 6.8, -4.5], rot: [0.22, -0.25, -0.22], scale: [6.2, 15] },
    { pos: [0.5, 7.2, -9.0], rot: [0.24, 0, -0.18], scale: [8.0, 16] },
  ];

  return (
    <group>
      {/* Subtle Jade-Blue Mist Drifting Across the Moonlight Pool & Waterfall */}
      <group ref={mistGroupRef}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[(i - 2) * 7.5, 0.22 + (i % 2) * 0.18, -3.5]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[18, 12]} />
            <meshBasicMaterial
              map={textures.glowSprite}
              color="#5f939a"
              transparent
              opacity={0.075}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* Subtle Volumetric Moonlight Rays Filtering Between Trees */}
      <group>
        {moonRays.map((ray, idx) => (
          <mesh key={idx} position={ray.pos} rotation={ray.rot}>
            <planeGeometry args={ray.scale} />
            <meshBasicMaterial
              map={textures.moonBeam}
              color="#dde8dc"
              transparent
              opacity={0.11}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* Floating Golden Fireflies over Streams & Reeds */}
      <points ref={firefliesRef} geometry={fireflyGeo} frustumCulled={false}>
        <pointsMaterial
          map={textures.glowSprite}
          color="#ffe699"
          size={0.19}
          sizeAttenuation
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Drifting Falling Cherry Blossom Petals */}
      <instancedMesh
        ref={petalsRef}
        args={[undefined, undefined, PETAL_COUNT]}
        frustumCulled={false}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#f4c5cc"
          transparent
          opacity={0.86}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}
