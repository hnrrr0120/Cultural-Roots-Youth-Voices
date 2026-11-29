import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import { ScholarRock } from './ArchitecturalPrimitives';

interface WaterfallProps {
  position?: [number, number, number];
  rotationY?: number;
}

export function Waterfall({
  position = [-9.6, 0, -12.6],
  rotationY = 0.42,
}: WaterfallProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  const upperSheetRef = useRef<THREE.MeshStandardMaterial>(null);
  const lowerSheetRef = useRef<THREE.MeshStandardMaterial>(null);
  const foamRingRef = useRef<THREE.Mesh>(null);

  // Clone streamFlowMap so waterfall vertical speed is independent of stream horizontal speed
  const waterfallTex = useMemo(() => {
    const cloned = textures.streamFlowMap.clone();
    cloned.wrapS = THREE.RepeatWrapping;
    cloned.wrapT = THREE.RepeatWrapping;
    cloned.repeat.set(1.4, 2.2);
    cloned.needsUpdate = true;
    return cloned;
  }, [textures]);

  // Curved falling water ribbon geometry (top ledge -> mid rock step -> splash pool)
  const cascadeGeom = useMemo(() => {
    const geom = new THREE.PlaneGeometry(2.1, 3.1, 12, 20);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i); // +1.55 top -> -1.55 bottom
      const t = (1.55 - y) / 3.1; // 0 top -> 1 bottom
      const forwardCurve = Math.pow(t, 1.35) * 1.45;
      const stepRipple = Math.sin(t * Math.PI * 2) * 0.08;
      pos.setZ(i, forwardCurve + stepRipple);
      pos.setX(i, x * (0.85 + t * 0.25));
    }
    geom.computeVertexNormals();
    geom.computeBoundingBox();
    geom.computeBoundingSphere();
    return geom;
  }, []);

  useFrame(({ clock }, delta) => {
    waterfallTex.offset.y = (waterfallTex.offset.y + delta * 1.45) % 1;
    const t = clock.getElapsedTime();
    if (foamRingRef.current) {
      const s = 1 + Math.sin(t * 2.6) * 0.06;
      foamRingRef.current.scale.set(s, s, 1);
    }
    if (upperSheetRef.current) {
      upperSheetRef.current.emissiveIntensity = 0.22 + Math.sin(t * 3.1) * 0.04;
    }
    if (lowerSheetRef.current) {
      lowerSheetRef.current.emissiveIntensity = 0.25 + Math.cos(t * 2.8) * 0.04;
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Natural Layered Rock Cliff Formation */}
      <ScholarRock position={[-1.45, 0, -0.3]} scale={1.9} seed={2.4} />
      <ScholarRock position={[1.45, 0, -0.2]} scale={1.8} seed={4.8} />
      <ScholarRock position={[0, 0.9, -1.1]} scale={2.2} seed={7.3} />
      <ScholarRock position={[-0.95, 0.2, 0.65]} scale={1.05} seed={1.5} />
      <ScholarRock position={[0.95, 0.2, 0.7]} scale={1.0} seed={5.9} />

      {/* Mossy Stone Ledge Cushion */}
      <mesh position={[0, 1.45, -0.45]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial color="#3c5244" roughness={0.9} metalness={0.04} />
      </mesh>

      {/* Main Cascading Water Curtain */}
      <mesh geometry={cascadeGeom} position={[0, 1.35, 0.05]}>
        <meshStandardMaterial
          ref={upperSheetRef}
          map={waterfallTex}
          color="#a8d5ee"
          emissive="#7db7dc"
          emissiveIntensity={0.24}
          roughness={0.18}
          metalness={0.15}
          transparent
          opacity={0.86}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Secondary Inner Foam Stream */}
      <mesh geometry={cascadeGeom} position={[0.12, 1.3, 0.14]} scale={[0.68, 0.96, 1]}>
        <meshStandardMaterial
          ref={lowerSheetRef}
          map={waterfallTex}
          color="#ddf1fc"
          emissive="#b8e1f8"
          emissiveIntensity={0.28}
          roughness={0.25}
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Splash Pool Foam & Mist Ring */}
      <mesh
        ref={foamRingRef}
        position={[0, -0.1, 1.45]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[1.65, 24]} />
        <meshBasicMaterial
          map={textures.glowSprite}
          color="#cbe8fa"
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Cool Moonlit Splash Accent Light */}
      <pointLight
        position={[0, 1.2, 1.4]}
        color="#a8d4f4"
        intensity={1.9}
        distance={8}
        decay={2}
      />
    </group>
  );
}
