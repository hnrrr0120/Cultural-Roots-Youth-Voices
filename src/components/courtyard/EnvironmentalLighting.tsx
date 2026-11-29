import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { getProceduralTextures } from '../../utils/proceduralTextures';

interface EnvironmentalLightingProps {
  isSoftwareGl: boolean;
  isDiscoverActive?: boolean;
}

export function EnvironmentalLighting({
  isSoftwareGl,
  isDiscoverActive = false,
}: EnvironmentalLightingProps) {
  const { scene, gl } = useThree();
  const cloudsRef = useRef<THREE.Group>(null);
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);

  // Setup RoomEnvironment PMREM + serene ink-jade night fog matching the reference atmosphere
  useEffect(() => {
    const horizonColor = new THREE.Color('#132125');
    scene.background = horizonColor;
    scene.fog = new THREE.FogExp2('#132125', 0.0085);

    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;

    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      envRT.dispose();
    };
  }, [scene, gl]);

  useEffect(() => {
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.density = isDiscoverActive ? 0.0025 : 0.0085;
    }
  }, [scene, isDiscoverActive]);

  // Distant layered mountain silhouettes (two rings for soft depth & turquoise valley mist)
  const mountains = useMemo(() => {
    const items: Array<{
      x: number;
      z: number;
      r: number;
      h: number;
      rot: number;
      color: string;
    }> = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const dist = 66 + (i % 3) * 14;
      items.push({
        x: Math.cos(angle) * dist,
        z: Math.sin(angle) * dist,
        r: 20 + (i % 4) * 5,
        h: 16 + ((i * 7) % 13),
        rot: angle,
        color: i % 2 === 0 ? '#0c1518' : '#080e11',
      });
    }
    return items;
  }, []);

  useFrame(({ clock }) => {
    if (!cloudsRef.current) return;
    const t = clock.getElapsedTime();
    cloudsRef.current.children.forEach((child, idx) => {
      child.position.x = (idx - 2) * 16 + Math.sin(t * 0.028 + idx * 1.4) * 5.2;
    });
  });

  return (
    <group>
      {/* Ink-charcoal night sky dome fading into soft jade mist */}
      <mesh>
        <sphereGeometry args={[125, 32, 24]} />
        <meshBasicMaterial map={textures.skyGradient} side={THREE.BackSide} fog={false} />
      </mesh>

      {/* Balanced twilight sky & warm stone courtyard fill */}
      <hemisphereLight args={['#8fb2ba', '#232826', 1.25]} />

      {/* Soft warm ivory moonlight key light */}
      <directionalLight
        position={[20, 32, 18]}
        intensity={1.45}
        color="#ffebd2"
        castShadow={!isSoftwareGl}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={5}
        shadow-camera-far={105}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-radius={4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />

      {/* Cool jade-teal moonlight rim sculpting dark slate roof tiles & blossom trees */}
      <directionalLight position={[-18, 22, -32]} intensity={0.85} color="#7fb2be" />

      {/* Large Soft Textured Full Moon with Warm Cream Halo */}
      <group position={[6.5, 25.5, -82]}>
        <mesh>
          <planeGeometry args={[13.8, 13.8]} />
          <meshBasicMaterial
            map={textures.moonSurface}
            transparent
            opacity={0.96}
            depthWrite={false}
            fog={false}
          />
        </mesh>
        <sprite scale={[38, 38, 1]} position={[0, 0, -0.5]}>
          <spriteMaterial
            map={textures.glowSprite}
            color="#f5d49c"
            transparent
            opacity={0.44}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            fog={false}
          />
        </sprite>
      </group>

      {/* Subtle nocturnal horizon mist clouds */}
      <group ref={cloudsRef}>
        {[
          { y: 22, z: -76, w: 30, h: 6.5, op: 0.1 },
          { y: 28, z: -78, w: 36, h: 7.5, op: 0.08 },
          { y: 19, z: -74, w: 26, h: 5.5, op: 0.11 },
          { y: 26, z: -75, w: 32, h: 6.8, op: 0.08 },
          { y: 24, z: -77, w: 28, h: 6.0, op: 0.09 },
        ].map((c, idx) => (
          <mesh key={idx} position={[(idx - 2) * 16, c.y, c.z]}>
            <planeGeometry args={[c.w, c.h]} />
            <meshBasicMaterial
              map={textures.glowSprite}
              color="#638b91"
              transparent
              opacity={c.op}
              depthWrite={false}
              fog={false}
            />
          </mesh>
        ))}
      </group>

      {/* Subtle jade-teal valley mist glow behind the outer walls */}
      <mesh position={[0, 2.2, -36]} rotation={[0, 0, 0]}>
        <planeGeometry args={[92, 12]} />
        <meshBasicMaterial
          map={textures.glowSprite}
          color="#28585c"
          transparent
          opacity={0.28}
          depthWrite={false}
          fog={false}
        />
      </mesh>

      {/* Distant layered mountain silhouettes */}
      <group>
        {mountains.map((m, idx) => (
          <mesh key={idx} position={[m.x, m.h * 0.35 - 2, m.z]} rotation={[0, m.rot, 0]}>
            <coneGeometry args={[m.r, m.h, 8]} />
            <meshStandardMaterial color={m.color} roughness={0.95} metalness={0.02} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
