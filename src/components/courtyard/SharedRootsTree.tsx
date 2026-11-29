import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from '../../utils/proceduralTextures';

const LEAF_CLUSTER_COUNT = 210;
const PARTICLE_COUNT = 95;

interface LeafCardSpec {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  tint: THREE.Color;
}

export function SharedRootsTree() {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  const leafMeshRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const rootLightMatsRef = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const heartLightRef = useRef<THREE.PointLight>(null);

  // Graceful ancient tree with wide spreading branches that preserve a clear sightline to the Create Hall behind
  const {
    trunkGeoms,
    branchGeoms,
    barkRootGeoms,
    goldenVeinGeoms,
    leafSpecs,
  } = useMemo(() => {
    const trunkA = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.1, -0.05, 0.08),
        new THREE.Vector3(0.2, 0.85, 0.14),
        new THREE.Vector3(-0.14, 1.75, -0.08),
        new THREE.Vector3(0.06, 2.45, 0.04),
      ]),
      24,
      0.27,
      10,
      false
    );
    const trunkB = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.16, -0.05, -0.1),
        new THREE.Vector3(-0.12, 0.9, -0.06),
        new THREE.Vector3(0.16, 1.85, 0.1),
        new THREE.Vector3(-0.04, 2.4, -0.02),
      ]),
      22,
      0.2,
      10,
      false
    );

    // Three primary sweeping boughs (China -> West, Japan -> East, South Korea -> North-East/North-West open crown)
    const branchSpecs: Array<{ pts: THREE.Vector3[]; radius: number; tip: THREE.Vector3 }> = [
      // West primary bough (Discover)
      {
        pts: [
          new THREE.Vector3(-0.06, 2.1, 0.04),
          new THREE.Vector3(-1.1, 2.75, 0.25),
          new THREE.Vector3(-2.3, 3.25, 0.15),
          new THREE.Vector3(-3.25, 3.55, -0.15),
        ],
        radius: 0.14,
        tip: new THREE.Vector3(-3.25, 3.55, -0.15),
      },
      {
        pts: [
          new THREE.Vector3(-1.3, 2.85, 0.22),
          new THREE.Vector3(-2.0, 3.45, -0.65),
          new THREE.Vector3(-2.6, 3.85, -1.05),
        ],
        radius: 0.08,
        tip: new THREE.Vector3(-2.6, 3.85, -1.05),
      },
      {
        pts: [
          new THREE.Vector3(-1.85, 3.1, 0.18),
          new THREE.Vector3(-2.25, 3.35, 1.05),
          new THREE.Vector3(-2.75, 3.65, 1.5),
        ],
        radius: 0.07,
        tip: new THREE.Vector3(-2.75, 3.65, 1.5),
      },

      // East primary bough (Dialogue)
      {
        pts: [
          new THREE.Vector3(0.08, 2.15, -0.02),
          new THREE.Vector3(1.15, 2.8, -0.18),
          new THREE.Vector3(2.35, 3.3, 0.12),
          new THREE.Vector3(3.3, 3.6, 0.3),
        ],
        radius: 0.14,
        tip: new THREE.Vector3(3.3, 3.6, 0.3),
      },
      {
        pts: [
          new THREE.Vector3(1.4, 2.9, -0.12),
          new THREE.Vector3(2.1, 3.55, -0.9),
          new THREE.Vector3(2.65, 3.9, -1.3),
        ],
        radius: 0.08,
        tip: new THREE.Vector3(2.65, 3.9, -1.3),
      },
      {
        pts: [
          new THREE.Vector3(1.85, 3.1, 0.04),
          new THREE.Vector3(2.25, 3.35, 1.0),
          new THREE.Vector3(2.7, 3.65, 1.5),
        ],
        radius: 0.07,
        tip: new THREE.Vector3(2.7, 3.65, 1.5),
      },

      // North-Left & North-Right framing boughs (open central sightline to Create Hall!)
      {
        pts: [
          new THREE.Vector3(-0.02, 2.3, -0.06),
          new THREE.Vector3(-0.55, 3.25, -0.85),
          new THREE.Vector3(-1.15, 3.85, -1.65),
        ],
        radius: 0.11,
        tip: new THREE.Vector3(-1.15, 3.85, -1.65),
      },
      {
        pts: [
          new THREE.Vector3(0.05, 2.35, -0.04),
          new THREE.Vector3(0.65, 3.3, -0.85),
          new THREE.Vector3(1.25, 3.9, -1.6),
        ],
        radius: 0.11,
        tip: new THREE.Vector3(1.25, 3.9, -1.6),
      },
      // Foreground balancing limb
      {
        pts: [
          new THREE.Vector3(0.04, 2.05, 0.1),
          new THREE.Vector3(0.3, 2.85, 1.0),
          new THREE.Vector3(0.08, 3.45, 1.85),
        ],
        radius: 0.1,
        tip: new THREE.Vector3(0.08, 3.45, 1.85),
      },
    ];

    const branchGeoms = branchSpecs.map((b) => {
      const curve = new THREE.CatmullRomCurve3(b.pts);
      return new THREE.TubeGeometry(curve, 16, b.radius, 8, false);
    });

    // 8 exposed roots extending naturally down the mossy bank right into the Moonlight Pool
    const barkRoots: THREE.TubeGeometry[] = [];
    const veins: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + 0.18;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const perpX = -sin;
      const perpZ = cos;
      const wave = (i % 2 === 0 ? 1 : -1) * 0.28;

      const rootCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cos * 0.22, 0.48, sin * 0.22),
        new THREE.Vector3(cos * 1.1 + perpX * wave, 0.12, sin * 1.1 + perpZ * wave),
        new THREE.Vector3(cos * 2.35 - perpX * wave * 0.6, -0.05, sin * 2.35 - perpZ * wave * 0.6),
        new THREE.Vector3(cos * 3.55, -0.34, sin * 3.55),
      ]);
      barkRoots.push(new THREE.TubeGeometry(rootCurve, 20, 0.08, 7, false));

      const veinCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cos * 0.22, 0.54, sin * 0.22),
        new THREE.Vector3(cos * 1.1 + perpX * wave, 0.19, sin * 1.1 + perpZ * wave),
        new THREE.Vector3(cos * 2.35 - perpX * wave * 0.6, 0.02, sin * 2.35 - perpZ * wave * 0.6),
        new THREE.Vector3(cos * 3.45, -0.24, sin * 3.45),
      ]);
      veins.push(new THREE.TubeGeometry(veinCurve, 20, 0.022, 6, false));
    }

    // Natural deep pine-jade & olive-green foliage clusters (never bulky white/cloud shapes)
    const leaves: LeafCardSpec[] = [];
    const anchorPoints: THREE.Vector3[] = branchSpecs.map((b) => b.tip);
    branchSpecs.forEach((b) => {
      if (b.pts.length >= 3) anchorPoints.push(b.pts[1]);
    });

    for (let i = 0; i < LEAF_CLUSTER_COUNT; i++) {
      const anchor = anchorPoints[i % anchorPoints.length];
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 1.3) * 23421.631;
      const s3 = Math.sin(i * 45.164 + 2.7) * 19283.141;
      const r1 = (s1 - Math.floor(s1)) - 0.5;
      const r2 = (s2 - Math.floor(s2)) - 0.5;
      const r3 = (s3 - Math.floor(s3)) - 0.5;

      const spread = 1.35;
      const pos: [number, number, number] = [
        anchor.x + r1 * spread * 1.4,
        anchor.y + r2 * 0.68 + 0.1,
        anchor.z + r3 * spread * 1.4,
      ];

      const tint = new THREE.Color();
      if (i % 9 === 0) {
        tint.setHSL(0.96, 0.45, 0.72); // Subtle pale sakura-blossom touch at canopy tips
      } else if (i % 5 === 0) {
        tint.setHSL(0.14, 0.46, 0.42); // Subtle warm lantern-lit moss gold
      } else {
        tint.setHSL(0.28 + (i % 4) * 0.02, 0.4, 0.28 + (i % 4) * 0.045); // Natural olive-pine green
      }

      leaves.push({
        pos,
        rot: [r2 * 1.3, r1 * Math.PI * 2, r3 * 1.3],
        scale: 0.65 + (i % 5) * 0.13,
        tint,
      });
    }

    return {
      trunkGeoms: [trunkA, trunkB],
      branchGeoms,
      barkRootGeoms: barkRoots,
      goldenVeinGeoms: veins,
      leafSpecs: leaves,
    };
  }, []);

  useLayoutEffect(() => {
    if (!leafMeshRef.current) return;
    const dummy = new THREE.Object3D();
    leafSpecs.forEach((leaf, i) => {
      dummy.position.set(leaf.pos[0], leaf.pos[1], leaf.pos[2]);
      dummy.rotation.set(leaf.rot[0], leaf.rot[1], leaf.rot[2]);
      dummy.scale.setScalar(leaf.scale);
      dummy.updateMatrix();
      leafMeshRef.current!.setMatrixAt(i, dummy.matrix);
      leafMeshRef.current!.setColorAt(i, leaf.tint);
    });
    leafMeshRef.current.instanceMatrix.needsUpdate = true;
    if (leafMeshRef.current.instanceColor) {
      leafMeshRef.current.instanceColor.needsUpdate = true;
    }
    leafMeshRef.current.computeBoundingSphere();
  }, [leafSpecs]);

  const { particleGeo, baseAngles, radii, speeds, heights } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const angles = new Float32Array(PARTICLE_COUNT);
    const rads = new Float32Array(PARTICLE_COUNT);
    const spds = new Float32Array(PARTICLE_COUNT);
    const hts = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const a = (i / PARTICLE_COUNT) * Math.PI * 2 + (i % 7) * 0.4;
      const r = 1.6 + ((i * 37) % 100) / 26;
      const y = 0.6 + ((i * 53) % 100) / 22;
      angles[i] = a;
      rads[i] = r;
      spds[i] = 0.14 + (i % 5) * 0.035;
      hts[i] = y;

      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return {
      particleGeo: geo,
      baseAngles: angles,
      radii: rads,
      speeds: spds,
      heights: hts,
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const a = baseAngles[i] + t * speeds[i];
        const r = radii[i] + Math.sin(t * 0.75 + i) * 0.24;
        const y = heights[i] + Math.sin(t * 1.05 + i * 0.7) * 0.3;
        posAttr.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r);
      }
      posAttr.needsUpdate = true;
    }

    rootLightMatsRef.current.forEach((mat, idx) => {
      if (mat) {
        mat.emissiveIntensity = 1.75 + Math.sin(t * 1.8 - idx * 0.65) * 0.45;
      }
    });

    if (heartLightRef.current) {
      heartLightRef.current.intensity = 4.8 + Math.sin(t * 1.5) * 0.55;
    }
  });

  return (
    <group position={[0, 0.24, 0]}>
      {trunkGeoms.map((geom, idx) => (
        <mesh key={idx} geometry={geom} castShadow receiveShadow>
          <meshStandardMaterial
            map={textures.barkColor}
            bumpMap={textures.barkBump}
            bumpScale={0.08}
            color="#4a382e"
            roughness={0.86}
            metalness={0.04}
          />
        </mesh>
      ))}

      {branchGeoms.map((geom, idx) => (
        <mesh key={idx} geometry={geom} castShadow receiveShadow>
          <meshStandardMaterial
            map={textures.barkColor}
            bumpMap={textures.barkBump}
            bumpScale={0.05}
            color="#46342b"
            roughness={0.84}
            metalness={0.04}
          />
        </mesh>
      ))}

      {barkRootGeoms.map((geom, idx) => (
        <mesh key={idx} geometry={geom} castShadow receiveShadow>
          <meshStandardMaterial
            map={textures.barkColor}
            bumpMap={textures.barkBump}
            bumpScale={0.06}
            color="#3e2d23"
            roughness={0.85}
          />
        </mesh>
      ))}

      {goldenVeinGeoms.map((geom, idx) => (
        <mesh key={idx} geometry={geom}>
          <meshStandardMaterial
            ref={(el) => {
              rootLightMatsRef.current[idx] = el;
            }}
            color="#f8d284"
            emissive="#f4b249"
            emissiveIntensity={1.85}
            roughness={0.25}
            metalness={0.55}
          />
        </mesh>
      ))}

      <instancedMesh
        ref={leafMeshRef}
        args={[undefined, undefined, LEAF_CLUSTER_COUNT]}
        castShadow
        receiveShadow
      >
        <planeGeometry args={[1.25, 1.25]} />
        <meshStandardMaterial
          map={textures.foliageLeaf}
          alphaTest={0.34}
          side={THREE.DoubleSide}
          roughness={0.68}
          metalness={0.04}
        />
      </instancedMesh>

      <points ref={particlesRef} geometry={particleGeo} frustumCulled={false}>
        <pointsMaterial
          map={textures.glowSprite}
          color="#ffe6a8"
          size={0.2}
          sizeAttenuation
          transparent
          opacity={0.82}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <pointLight
        ref={heartLightRef}
        position={[0, 1.4, 0.3]}
        color="#ffc76b"
        intensity={4.6}
        distance={16}
        decay={2}
      />
    </group>
  );
}
