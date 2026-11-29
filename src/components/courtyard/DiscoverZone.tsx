import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { DISCOVER_THEMES, type CountryId, type DiscoverThemeId } from '../../data/discoverExhibition';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import {
  CurvedPavilionRoof,
  MoonGateWall,
  PalaceLantern,
  ScholarRock,
  StoneBalustrade,
  StoneGardenLantern,
} from './ArchitecturalPrimitives';

interface DiscoverZoneProps {
  isHovered: boolean;
  isActive: boolean;
  selectedThemeId: DiscoverThemeId | null;
  selectedCountryId: CountryId | null;
  hoveredCountryId: CountryId | null;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
  onSelectCountry: (countryId: CountryId) => void;
  onHoverCountry: (countryId: CountryId | null) => void;
}

export function DiscoverZone({
  isHovered,
  isActive,
  selectedThemeId,
  selectedCountryId,
  hoveredCountryId,
  onSelect,
  onHover,
  onSelectCountry,
  onHoverCountry,
}: DiscoverZoneProps) {
  const { gl } = useThree();
  const textures = useMemo(() => getProceduralTextures(gl.capabilities.getMaxAnisotropy()), [gl]);
  const highlighted = isHovered || isActive;
  const activeTheme = useMemo(
    () => DISCOVER_THEMES.find((t) => t.id === selectedThemeId) ?? DISCOVER_THEMES[0],
    [selectedThemeId]
  );

  const alcoves = useMemo(
    () => [
      {
        id: 'china' as CountryId,
        name: 'CHINA',
        pos: [-1.15, 0.34, -2.6] as [number, number, number],
        rotY: 0.24,
        scrollTex: textures.chinaScroll,
        pedestalColor: '#48261f',
      },
      {
        id: 'japan' as CountryId,
        name: 'JAPAN',
        pos: [-1.65, 0.34, 0] as [number, number, number],
        rotY: 0,
        scrollTex: textures.japanScroll,
        pedestalColor: '#5b4b38',
      },
      {
        id: 'korea' as CountryId,
        name: 'SOUTH KOREA',
        pos: [-1.15, 0.34, 2.6] as [number, number, number],
        rotY: -0.24,
        scrollTex: textures.koreaScroll,
        pedestalColor: '#283e3b',
      },
    ],
    [textures]
  );

  return (
    <group position={[-16.2, 0, -1]}>
      {/* Carved Whitewashed Moon Gate Threshold */}
      <MoonGateWall
        position={[6.2, 0, 0]}
        rotationY={Math.PI / 2}
        wallWidth={8.0}
        wallHeight={3.7}
        gateRadius={1.32}
      />

      {/* Raised Granite Exhibition Terrace */}
      <mesh position={[0, 0.17, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.8, 0.34, 9.2]} />
        <meshStandardMaterial
          map={textures.stoneColor}
          bumpMap={textures.stoneBump}
          bumpScale={0.025}
          color="#5f6972"
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Stone Balustrades framing the eastern porch corners */}
      <StoneBalustrade length={2.2} position={[3.25, 0.34, -3.3]} rotationY={Math.PI / 2} />
      <StoneBalustrade length={2.2} position={[3.25, 0.34, 3.3]} rotationY={Math.PI / 2} />

      {/* Warm edge glow strip beneath the terrace */}
      <mesh position={[3.42, 0.08, 0]}>
        <boxGeometry args={[0.06, 0.05, 8.8]} />
        <meshStandardMaterial
          color="#f4b75f"
          emissive="#eb9e3b"
          emissiveIntensity={highlighted ? 2.2 : 1.15}
        />
      </mesh>

      {/* Satin Rosewood Pavilion Columns */}
      {[
        [-2.55, -3.7],
        [2.55, -3.7],
        [-2.55, -1.2],
        [2.55, -1.2],
        [-2.55, 1.2],
        [2.55, 1.2],
        [-2.55, 3.7],
        [2.55, 3.7],
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0.34, z]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.2, 0.25, 0.2, 12]} />
            <meshStandardMaterial color="#707a82" roughness={0.74} />
          </mesh>
          <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.15, 3.5, 14]} />
            <meshPhysicalMaterial
              map={textures.woodColor}
              bumpMap={textures.woodBump}
              bumpScale={0.02}
              color="#552d23"
              roughness={0.44}
              metalness={0.08}
              clearcoat={0.4}
            />
          </mesh>
        </group>
      ))}

      {/* Warm Backlit Wooden Lattice Backdrop Wall */}
      <mesh position={[-2.62, 2.15, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[7.0, 3.1]} />
        <meshStandardMaterial
          map={textures.latticePattern}
          emissive="#f0ad4d"
          emissiveMap={textures.latticePattern}
          emissiveIntensity={0.45}
          roughness={0.55}
          side={2}
        />
      </mesh>

      {/* Curved Dark Slate Pavilion Roof */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <CurvedPavilionRoof
          width={10.8}
          depth={7.6}
          height={1.82}
          eaveFlare={0.58}
          position={[0, 3.76, 0]}
          highlighted={highlighted}
          eaveGlowIntensity={1.45}
        />
      </group>

      {/* Three Equally Prominent Wooden Exhibition Display Stands (CHINA · JAPAN · SOUTH KOREA) */}
      {alcoves.map((alcove, idx) => {
        const countryLit =
          selectedCountryId === alcove.id || hoveredCountryId === alcove.id;
        return (
          <group
            key={alcove.name}
            position={alcove.pos}
            rotation={[0, Math.PI / 2 + alcove.rotY, 0]}
            onClick={(e) => {
              e.stopPropagation();
              if (!isActive) {
                onSelect();
              }
              onSelectCountry(alcove.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHover(true);
              onHoverCountry(alcove.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              onHover(false);
              onHoverCountry(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh position={[0, 1.58, -0.35]} castShadow>
              <boxGeometry args={[1.7, 2.6, 0.12]} />
              <meshStandardMaterial color="#2e1f19" roughness={0.56} metalness={0.14} />
            </mesh>
            {/* Subtle golden museum frame trim around each wooden exhibition stand */}
            <mesh position={[0, 1.58, -0.34]}>
              <boxGeometry args={[1.76, 2.66, 0.06]} />
              <meshStandardMaterial
                color="#d8b56c"
                emissive={countryLit ? activeTheme.scrollAccent : '#c99b4d'}
                emissiveIntensity={countryLit ? 1.4 : 0.25}
                roughness={0.35}
                metalness={0.65}
              />
            </mesh>
            <mesh position={[0, 1.6, -0.27]}>
              <planeGeometry args={[1.46, 2.26]} />
              <meshStandardMaterial
                map={alcove.scrollTex}
                emissive={countryLit ? activeTheme.scrollAccent : '#f4cb88'}
                emissiveMap={alcove.scrollTex}
                emissiveIntensity={countryLit ? 1.25 : highlighted ? 0.92 : 0.62}
                roughness={0.42}
              />
            </mesh>
            <mesh position={[0, 0.44, 0.38]} castShadow receiveShadow>
              <boxGeometry args={[0.66, 0.88, 0.66]} />
              <meshStandardMaterial color={alcove.pedestalColor} roughness={0.48} metalness={0.16} />
            </mesh>
            {idx === 0 && (
              <group position={[0, 1.04, 0.38]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.2, 0.15, 0.28, 16]} />
                  <meshStandardMaterial color="#cfa056" roughness={0.28} metalness={0.86} />
                </mesh>
                <mesh position={[0, 0.16, 0]}>
                  <torusGeometry args={[0.19, 0.025, 8, 20]} />
                  <meshStandardMaterial color="#d8ad62" roughness={0.26} metalness={0.88} />
                </mesh>
              </group>
            )}
            {idx === 1 && (
              <group position={[0, 0.96, 0.38]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.24, 0.2, 0.18, 16]} />
                  <meshStandardMaterial color="#737d85" roughness={0.78} />
                </mesh>
                <mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <circleGeometry args={[0.17, 16]} />
                  <meshPhysicalMaterial color="#18384a" roughness={0.08} clearcoat={1} />
                </mesh>
              </group>
            )}
            {idx === 2 && (
              <group position={[0, 1.06, 0.38]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.18, 20, 20]} />
                  <meshPhysicalMaterial
                    color="#95c9b6"
                    roughness={0.18}
                    metalness={0.08}
                    clearcoat={0.9}
                    clearcoatRoughness={0.12}
                  />
                </mesh>
                <mesh position={[0, 0.16, 0]}>
                  <cylinderGeometry args={[0.07, 0.09, 0.08, 14]} />
                  <meshPhysicalMaterial color="#95c9b6" roughness={0.18} clearcoat={0.9} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}

      <PalaceLantern position={[2.3, 3.2, -2.5]} scale={0.88} phaseOffset={0.5} />
      <PalaceLantern position={[2.3, 3.2, 2.5]} scale={0.88} phaseOffset={1.8} />

      <StoneGardenLantern position={[3.0, 0.34, -4.1]} scale={0.8} phaseOffset={0.9} />
      <StoneGardenLantern position={[3.0, 0.34, 4.1]} scale={0.8} phaseOffset={2.6} />
      <ScholarRock position={[3.6, 0, -5.0]} scale={0.82} seed={7.1} />
      <ScholarRock position={[-4.3, 0, 3.6]} scale={1.15} seed={2.2} />

      <pointLight
        position={[0.6, 3.0, 0]}
        color="#ffcf82"
        intensity={highlighted ? 6.2 : 3.6}
        distance={15}
        decay={2}
      />

      {/* General pavilion click target when overviewing courtyard */}
      {!isActive && (
        <mesh
          position={[0, 2.3, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            onHover(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <boxGeometry args={[7.6, 5.4, 9.8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}
