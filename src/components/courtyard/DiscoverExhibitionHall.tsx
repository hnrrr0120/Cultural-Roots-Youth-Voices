import { useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  BOOTH_GARMENT_LABEL,
  BOOTH_LOCAL_X,
  DISCOVER_COUNTRIES,
  DISCOVER_THEMES,
  THEME_STATION_Z,
  type CountryId,
  type DiscoverThemeId,
} from '../../data/discoverExhibition';
import { getProceduralTextures } from '../../utils/proceduralTextures';
import {
  JapaneseKimonoGarment,
  KoreanHanbokGarment,
  MingHanfuGarment,
} from './TraditionalGarments';

interface DiscoverExhibitionHallProps {
  selectedThemeId: DiscoverThemeId | null;
  selectedCountryId: CountryId | null;
  hoveredCountryId: CountryId | null;
  isSoftwareGl: boolean;
  onSelectTheme: (themeId: DiscoverThemeId) => void;
  onSelectCountry: (countryId: CountryId) => void;
  onHoverCountry: (countryId: CountryId | null) => void;
}

const THEME_BAY_Z = [4.3, 2.15, 0.0, -2.15, -4.3] as const;

const BOOTH_PLACEMENTS: ReadonlyArray<{
  id: CountryId;
  pos: [number, number, number];
  rotY: number;
}> = [
  { id: 'china', pos: [BOOTH_LOCAL_X.china, 0, 0.25], rotY: 0.22 },
  { id: 'japan', pos: [BOOTH_LOCAL_X.japan, 0, -0.1], rotY: 0 },
  { id: 'korea', pos: [BOOTH_LOCAL_X.korea, 0, 0.25], rotY: -0.22 },
];

function createOrganicContourGeometry(
  points: Array<[number, number]>,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev[0] + curr[0]) * 0.5;
    const midY = (prev[1] + curr[1]) * 0.5;
    shape.quadraticCurveTo(prev[0], prev[1], midX, midY);
  }
  shape.lineTo(points[points.length - 1][0], points[points.length - 1][1]);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 20,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

export function DiscoverExhibitionHall({
  selectedThemeId,
  selectedCountryId,
  hoveredCountryId,
  isSoftwareGl,
  onSelectTheme,
  onSelectCountry,
  onHoverCountry,
}: DiscoverExhibitionHallProps) {
  const { gl } = useThree();
  const textures = useMemo(
    () => getProceduralTextures(gl.capabilities.getMaxAnisotropy()),
    [gl]
  );

  const boothsStationRef = useRef<THREE.Group>(null);
  const boothRefs = useRef<Array<THREE.Group | null>>([null, null, null]);
  const revealRef = useRef(0);
  const prevThemeRef = useRef<DiscoverThemeId | null>(null);

  const activeTheme = useMemo(
    () => DISCOVER_THEMES.find((t) => t.id === selectedThemeId) ?? null,
    [selectedThemeId]
  );

  // Organic stepped light-oak/travertine floor contours curving cleanly along the right mural wall
  const { outerContourGeo, innerContourGeo } = useMemo(() => {
    const outerPts: Array<[number, number]> = [
      [4.9, -6.4],
      [3.0, -5.8],
      [2.35, -3.5],
      [2.9, -1.2],
      [2.15, 1.1],
      [2.1, 3.2],
      [2.8, 5.1],
      [4.9, 6.2],
    ];
    const innerPts: Array<[number, number]> = [
      [4.9, -5.9],
      [3.4, -5.1],
      [2.75, -3.1],
      [3.35, -0.9],
      [2.55, 1.3],
      [2.5, 3.1],
      [3.25, 4.7],
      [4.9, 5.7],
    ];
    return {
      outerContourGeo: createOrganicContourGeometry(outerPts, 0.045),
      innerContourGeo: createOrganicContourGeometry(innerPts, 0.075),
    };
  }, []);

  // Animate the 3 cultural booths rising out of the marble floor & gliding to the selected theme station
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetReveal = selectedThemeId ? 1 : 0;
    revealRef.current = THREE.MathUtils.damp(revealRef.current, targetReveal, 5.2, dt);

    if (boothsStationRef.current && selectedThemeId) {
      const targetZ = THEME_STATION_Z[selectedThemeId];
      if (prevThemeRef.current === null) {
        boothsStationRef.current.position.z = targetZ;
      } else {
        boothsStationRef.current.position.z = THREE.MathUtils.damp(
          boothsStationRef.current.position.z,
          targetZ,
          4.5,
          dt
        );
      }
    }
    prevThemeRef.current = selectedThemeId;

    const r = revealRef.current;
    boothRefs.current.forEach((group, idx) => {
      if (!group) return;
      const staggered = THREE.MathUtils.clamp((r - idx * 0.06) / 0.88, 0, 1);
      const ease = 1 - Math.pow(1 - staggered, 3);
      group.visible = ease > 0.015;
      group.position.y = (1 - ease) * -1.45;
      const s = 0.72 + ease * 0.28;
      group.scale.set(s, Math.max(0.01, ease), s);
    });
  });

  const showFloatingLabels = selectedCountryId === null;

  return (
    <group position={[-48, 0, -1]}>
      {/* Warm indoor museum ambient & ceiling washes matching the reference gallery */}
      <pointLight position={[0, 4.0, 2.5]} color="#ffe2b4" intensity={6.5} distance={18} decay={1.6} />
      <pointLight position={[0, 4.0, -3.5]} color="#ffdfb0" intensity={6.2} distance={18} decay={1.6} />
      <pointLight
        position={[3.0, 3.2, 0.2]}
        color="#ffe6bd"
        intensity={5.8}
        distance={14}
        decay={1.6}
      />
      <pointLight
        position={[-4.2, 3.1, 0]}
        color="#ffdfb2"
        intensity={5.2}
        distance={15}
        decay={1.7}
      />
      {!isSoftwareGl && (
        <spotLight
          position={[0.5, 4.4, 3.5]}
          angle={0.75}
          penumbra={0.65}
          intensity={14}
          distance={16}
          color="#ffe6bf"
          castShadow
        />
      )}

      {/* Polished Dark Veined Marble Gallery Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[15.5, 22]} />
        <meshPhysicalMaterial
          map={textures.marbleFloor}
          color="#6b665d"
          roughness={0.22}
          metalness={0.08}
          clearcoat={0.65}
          clearcoatRoughness={0.16}
        />
      </mesh>

      {/* Organic Curved Stepped Floor Contours under the Right Mural Wall */}
      <mesh geometry={outerContourGeo} position={[0, 0.01, 0]} receiveShadow>
        <meshStandardMaterial color="#8f7f67" roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh geometry={innerContourGeo} position={[0, 0.02, 0]} receiveShadow>
        <meshStandardMaterial color="#b4a080" roughness={0.42} metalness={0.05} />
      </mesh>
      {/* Subtle warm perimeter floor cove strip tracing the inner step */}
      <mesh position={[2.25, 0.09, -0.1]} rotation={[0, 0.06, 0]}>
        <boxGeometry args={[0.04, 0.02, 9.6]} />
        <meshStandardMaterial
          color="#ffe2ae"
          emissive="#ffd18a"
          emissiveIntensity={1.25}
        />
      </mesh>

      {/* Dark Coffered Grid Ceiling & Recessed Warm Gallery Spotlights */}
      <group position={[0, 4.65, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[15.5, 22]} />
          <meshStandardMaterial color="#0d0f12" roughness={0.9} metalness={0.15} />
        </mesh>

        {/* Longitudinal ceiling beams */}
        {[-3.4, -1.1, 1.2, 3.5].map((x, idx) => (
          <mesh key={`cl-${idx}`} position={[x, -0.08, 0]}>
            <boxGeometry args={[0.14, 0.18, 20]} />
            <meshStandardMaterial color="#1b1815" roughness={0.75} metalness={0.2} />
          </mesh>
        ))}

        {/* Transverse ceiling beams */}
        {[-6.5, -3.8, -1.1, 1.6, 4.3, 7.0].map((z, idx) => (
          <mesh key={`ct-${idx}`} position={[0, -0.08, z]}>
            <boxGeometry args={[14.5, 0.18, 0.14]} />
            <meshStandardMaterial color="#1b1815" roughness={0.75} metalness={0.2} />
          </mesh>
        ))}

        {/* Pinpoint recessed warm museum downlights */}
        {[-2.2, 0.1, 2.3].map((x, ix) =>
          [-5.2, -2.4, 0.3, 3.0, 5.6].map((z, iz) => (
            <mesh key={`dl-${ix}-${iz}`} position={[x, -0.02, z]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.11, 16]} />
              <meshBasicMaterial color="#fff0cf" />
            </mesh>
          ))
        )}
      </group>

      {/* RIGHT WALL: Monumental Backlit Shan-Shui Ink-Wash Landscape Mural */}
      <group position={[4.55, 0, -0.2]}>
        {/* Dark architectural soffit / header framing the mural */}
        <mesh position={[0.18, 4.32, 0]}>
          <boxGeometry args={[0.9, 0.68, 12.2]} />
          <meshStandardMaterial color="#231c17" roughness={0.58} metalness={0.12} />
        </mesh>

        {/* Warm backlit mural wall surface */}
        <mesh position={[-0.08, 2.15, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[11.4, 3.95]} />
          <meshStandardMaterial
            map={textures.galleryMural}
            emissive="#f0dec0"
            emissiveMap={textures.galleryMural}
            emissiveIntensity={0.48}
            roughness={0.62}
            metalness={0.02}
          />
        </mesh>

        {/* Indirect warm perimeter cove light strips top & bottom */}
        <mesh position={[-0.1, 4.04, 0]}>
          <boxGeometry args={[0.06, 0.05, 11.4]} />
          <meshStandardMaterial color="#ffe9c2" emissive="#ffd99a" emissiveIntensity={2.2} />
        </mesh>
        <mesh position={[-0.1, 0.15, 0]}>
          <boxGeometry args={[0.06, 0.06, 11.4]} />
          <meshStandardMaterial color="#ffe5b8" emissive="#ffd18a" emissiveIntensity={1.9} />
        </mesh>
      </group>

      {/* REAR WALL: Slatted Bronze Mullions, Showcase Counter & Glowing Center Stele */}
      <group position={[0, 0, -8.35]}>
        <mesh position={[0, 2.35, 0]}>
          <planeGeometry args={[14.5, 4.7]} />
          <meshStandardMaterial color="#18191b" roughness={0.78} />
        </mesh>

        {/* Warm backlit textured bronze relief section */}
        <mesh position={[0.2, 1.85, 0.06]}>
          <planeGeometry args={[7.4, 1.8]} />
          <meshStandardMaterial
            map={textures.woodColor}
            color="#5c3d26"
            emissive="#8d5c33"
            emissiveIntensity={0.35}
            roughness={0.48}
          />
        </mesh>

        {/* Rear low walnut showcase counter */}
        <mesh position={[0.2, 0.52, 0.45]} castShadow receiveShadow>
          <boxGeometry args={[8.2, 1.04, 0.78]} />
          <meshStandardMaterial
            map={textures.woodColor}
            color="#5a3d2b"
            roughness={0.5}
            metalness={0.08}
          />
        </mesh>
        <mesh position={[0.2, 1.05, 0.45]}>
          <boxGeometry args={[8.1, 0.03, 0.68]} />
          <meshStandardMaterial color="#ffe3b5" emissive="#f4c278" emissiveIntensity={1.1} />
        </mesh>

        {/* Tall bronze vertical mullions */}
        {[-3.4, -1.1, 1.2, 3.6].map((x, i) => (
          <mesh key={`rm-${i}`} position={[x, 2.35, 0.12]}>
            <boxGeometry args={[0.06, 4.65, 0.08]} />
            <meshStandardMaterial color="#1c1815" roughness={0.45} metalness={0.45} />
          </mesh>
        ))}

        {/* Horizontal glowing top transom */}
        <mesh position={[0.2, 2.86, 0.1]}>
          <boxGeometry args={[7.8, 0.04, 0.06]} />
          <meshStandardMaterial color="#ffe0ad" emissive="#e8b874" emissiveIntensity={1.3} />
        </mesh>
      </group>

      {/* Central Glowing Exhibition Stele at Vanishing Point */}
      <group position={[0.35, 0, -5.85]}>
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 1.04, 0.52]} />
          <meshStandardMaterial color="#241c17" roughness={0.46} metalness={0.22} />
        </mesh>
        <mesh position={[0, 0.84, 0]}>
          <boxGeometry args={[0.54, 0.28, 0.54]} />
          <meshStandardMaterial color="#fff0d4" emissive="#ffd18a" emissiveIntensity={1.7} />
        </mesh>
        <pointLight position={[0, 1.15, 0]} color="#ffe0ab" intensity={2.4} distance={5} decay={2} />
      </group>

      {/* MID-LEFT AISLE: Dark Walnut Vertical-Slatted Vitrine Partition Wings */}
      {[2.65, -2.15].map((zPos, wingIdx) => (
        <group key={`vitrine-${wingIdx}`} position={[-2.75, 0, zPos]}>
          {/* Solid walnut cabinet base */}
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.06, 0.88, 2.45]} />
            <meshStandardMaterial
              map={textures.woodColor}
              color="#4f3524"
              roughness={0.48}
              metalness={0.08}
            />
          </mesh>

          {/* Warm illuminated exhibition deck */}
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[0.96, 0.04, 2.34]} />
            <meshStandardMaterial color="#fff0d4" emissive="#f4c274" emissiveIntensity={1.35} />
          </mesh>

          {/* Subtle glass display hood */}
          <mesh position={[0, 1.24, 0]}>
            <boxGeometry args={[0.96, 0.64, 2.34]} />
            <meshPhysicalMaterial
              color="#eef5f7"
              roughness={0.08}
              metalness={0.04}
              transparent
              opacity={0.22}
              depthWrite={false}
            />
          </mesh>

          {/* Dark bronze glass frame corner posts */}
          {[
            [-0.48, -1.17],
            [0.48, -1.17],
            [-0.48, 1.17],
            [0.48, 1.17],
          ].map(([px, pz], pidx) => (
            <mesh key={`vp-${pidx}`} position={[px, 1.24, pz]}>
              <boxGeometry args={[0.04, 0.68, 0.04]} />
              <meshStandardMaterial color="#181513" roughness={0.38} metalness={0.5} />
            </mesh>
          ))}

          {/* Upper Walnut Canopy & Vertical Wood Slats */}
          <mesh position={[0, 1.62, 0]} castShadow>
            <boxGeometry args={[1.06, 0.14, 2.45]} />
            <meshStandardMaterial color="#3c281c" roughness={0.5} metalness={0.1} />
          </mesh>
          <mesh position={[0, 3.12, 0]} castShadow>
            <boxGeometry args={[0.96, 2.9, 2.35]} />
            <meshStandardMaterial
              map={textures.woodColor}
              color="#3d281b"
              roughness={0.56}
              metalness={0.06}
            />
          </mesh>
          {/* Decorative bronze vertical slat ribs */}
          {[-0.95, -0.55, -0.15, 0.25, 0.65, 1.0].map((rz, sidx) => (
            <mesh key={`slat-${sidx}`} position={[0.49, 3.12, rz]}>
              <boxGeometry args={[0.03, 2.86, 0.04]} />
              <meshStandardMaterial color="#271911" roughness={0.48} />
            </mesh>
          ))}
        </group>
      ))}

      {/* LEFT GALLERY WALL: FIVE INTERACTIVE THEMED EXHIBITION AREAS (01 - 05) */}
      <group position={[-5.75, 0, 0]}>
        {/* Continuous limestone backing wall */}
        <mesh position={[0, 2.32, -0.1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[13.6, 4.65]} />
          <meshStandardMaterial
            map={textures.stoneColor}
            color="#575148"
            roughness={0.62}
            metalness={0.05}
          />
        </mesh>

        {/* Top walnut gallery soffit */}
        <mesh position={[0.25, 4.35, -0.1]}>
          <boxGeometry args={[0.65, 0.56, 13.6]} />
          <meshStandardMaterial color="#38251a" roughness={0.52} />
        </mesh>

        {/* Low continuous warm oak gallery rail */}
        <mesh position={[0.85, 0.72, -0.1]}>
          <boxGeometry args={[0.06, 0.06, 12.2]} />
          <meshStandardMaterial color="#8c6844" roughness={0.48} />
        </mesh>
        {[-5.2, -3.0, -0.8, 1.4, 3.6, 5.4].map((pz, idx) => (
          <mesh key={`railpost-${idx}`} position={[0.85, 0.36, pz]}>
            <boxGeometry args={[0.05, 0.72, 0.05]} />
            <meshStandardMaterial color="#705236" roughness={0.52} />
          </mesh>
        ))}

        {/* The 5 Distinct Themed Exhibition Bays */}
        {DISCOVER_THEMES.map((theme, idx) => {
          const z = THEME_BAY_Z[idx];
          const isSelected = selectedThemeId === theme.id;

          return (
            <group
              key={theme.id}
              position={[0, 0, z]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectTheme(theme.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              {/* Dark bronze vertical bay divider & warm indirect light slit */}
              <mesh position={[0.06, 2.15, -1.04]}>
                <boxGeometry args={[0.08, 4.1, 0.06]} />
                <meshStandardMaterial color="#181512" roughness={0.4} metalness={0.4} />
              </mesh>
              <mesh position={[0.03, 2.15, -0.96]}>
                <boxGeometry args={[0.03, 3.9, 0.03]} />
                <meshStandardMaterial
                  color="#fff0d4"
                  emissive={isSelected ? theme.scrollAccent : '#ffe0ac'}
                  emissiveIntensity={isSelected ? 2.4 : 1.1}
                />
              </mesh>

              {/* Warm parchment hanging calligraphy scroll */}
              <mesh position={[0.05, 2.55, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[1.34, 2.25]} />
                <meshStandardMaterial
                  map={textures.galleryScroll}
                  emissive={isSelected ? theme.scrollAccent : '#f4dcb6'}
                  emissiveMap={textures.galleryScroll}
                  emissiveIntensity={isSelected ? 0.65 : 0.25}
                  roughness={0.5}
                />
              </mesh>

              {/* Glowing active theme accent frame */}
              {isSelected && (
                <mesh position={[0.03, 2.55, 0]}>
                  <boxGeometry args={[0.03, 2.36, 1.44]} />
                  <meshStandardMaterial
                    color={theme.scrollAccent}
                    emissive={theme.scrollAccent}
                    emissiveIntensity={0.85}
                  />
                </mesh>
              )}

              {/* Walnut pedestal display table beneath the scroll */}
              <mesh position={[0.38, 0.48, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.64, 0.96, 1.54]} />
                <meshStandardMaterial
                  map={textures.woodColor}
                  color={isSelected ? '#6d472e' : '#573b29'}
                  roughness={0.48}
                />
              </mesh>
              <mesh position={[0.38, 0.98, 0]}>
                <boxGeometry args={[0.56, 0.04, 1.42]} />
                <meshStandardMaterial
                  color="#fff1d8"
                  emissive={isSelected ? theme.scrollAccent : '#f4c67c'}
                  emissiveIntensity={isSelected ? 1.8 : 0.95}
                />
              </mesh>

              {/* Subtle 3D clickable bay tag */}
              {showFloatingLabels && (
                <Html
                  position={[0.72, 1.38, 0]}
                  center
                  zIndexRange={[1, 5]}
                  distanceFactor={8.5}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTheme(theme.id);
                    }}
                    className={`cursor-pointer border px-2.5 py-1 text-left transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'border-[#e3c688] bg-[#161c1f] text-[#faf3e6] shadow-[0_0_16px_rgba(227,198,136,0.35)]'
                        : 'border-white/20 bg-[#101518]/90 text-[#d8cfc0] hover:border-[#c9aa6c]'
                    }`}
                  >
                    <span className="mr-1.5 text-[10px] font-medium tabular-nums text-[#d9bd82]">
                      {theme.index}
                    </span>
                    <span className="text-[11px] font-medium tracking-wide">
                      {theme.shortTitle}
                    </span>
                  </button>
                </Html>
              )}
            </group>
          );
        })}
      </group>

      {/* THREE INTERACTIVE CULTURAL BOOTHS (APPEAR AT THEME STATION WITH HANFU, KIMONO & HANBOK) */}
      <group ref={boothsStationRef} position={[0, 0, 2.4]}>
        {BOOTH_PLACEMENTS.map((placement, idx) => {
          const country = DISCOVER_COUNTRIES.find((c) => c.id === placement.id)!;
          const isCountryHovered = hoveredCountryId === country.id;
          const isCountrySelected = selectedCountryId === country.id;
          const lit = isCountryHovered || isCountrySelected;
          const scrollTex =
            country.id === 'china'
              ? textures.chinaScroll
              : country.id === 'japan'
              ? textures.japanScroll
              : textures.koreaScroll;

          return (
            <group
              key={country.id}
              position={[placement.pos[0], 0, placement.pos[2]]}
              rotation={[0, placement.rotY, 0]}
            >
              <group
                ref={(el) => {
                  boothRefs.current[idx] = el;
                }}
                visible={false}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!selectedThemeId) return;
                  onSelectCountry(country.id);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  if (!selectedThemeId) return;
                  onHoverCountry(country.id);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  onHoverCountry(null);
                  document.body.style.cursor = 'auto';
                }}
              >
                {/* Glowing golden floor ring anchoring the booth */}
                <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.58, 0.66, 36]} />
                  <meshBasicMaterial
                    color={lit ? '#ffe29e' : activeTheme?.scrollAccent ?? '#c9aa6c'}
                    transparent
                    opacity={lit ? 0.92 : 0.45}
                  />
                </mesh>

                {/* Walnut museum garment booth plinth */}
                <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.88, 0.68, 0.78]} />
                  <meshStandardMaterial
                    map={textures.woodColor}
                    color={country.panelTone}
                    roughness={0.44}
                    metalness={0.12}
                  />
                </mesh>

                {/* Warm backlit garment stage deck */}
                <mesh position={[0, 0.7, 0]}>
                  <boxGeometry args={[0.8, 0.04, 0.7]} />
                  <meshStandardMaterial
                    color="#fff2d9"
                    emissive={lit ? '#ffe09c' : country.accentColor}
                    emissiveIntensity={lit ? 1.8 : 0.95}
                  />
                </mesh>

                {/* Back heritage scroll panel framing the garment */}
                <mesh position={[0, 1.5, -0.35]} castShadow>
                  <boxGeometry args={[0.88, 1.62, 0.06]} />
                  <meshStandardMaterial color="#1f1712" roughness={0.46} metalness={0.2} />
                </mesh>
                <mesh position={[0, 1.51, -0.315]}>
                  <planeGeometry args={[0.74, 1.44]} />
                  <meshStandardMaterial
                    map={scrollTex}
                    emissive={lit ? country.accentColor : '#d9ba84'}
                    emissiveMap={scrollTex}
                    emissiveIntensity={lit ? 0.85 : 0.48}
                    roughness={0.5}
                  />
                </mesh>

                {/* Slim dark bronze corner posts & top canopy */}
                {[
                  [-0.4, 0.32],
                  [0.4, 0.32],
                ].map(([px, pz], pidx) => (
                  <mesh key={`post-${pidx}`} position={[px, 1.5, pz]}>
                    <boxGeometry args={[0.03, 1.6, 0.03]} />
                    <meshStandardMaterial color="#1b1613" roughness={0.35} metalness={0.55} />
                  </mesh>
                ))}
                <mesh position={[0, 2.31, -0.02]}>
                  <boxGeometry args={[0.88, 0.06, 0.74]} />
                  <meshStandardMaterial color="#241c17" roughness={0.44} metalness={0.28} />
                </mesh>
                {/* Warm overhead vitrine canopy light strip */}
                <mesh position={[0, 2.275, 0.04]}>
                  <boxGeometry args={[0.72, 0.02, 0.56]} />
                  <meshStandardMaterial
                    color="#fff4de"
                    emissive="#ffe0ab"
                    emissiveIntensity={1.65}
                  />
                </mesh>
                <pointLight
                  position={[0, 2.18, 0.16]}
                  color="#ffe4b8"
                  intensity={lit ? 2.4 : 1.5}
                  distance={3.2}
                  decay={2}
                />

                {/* Transparent museum glass showcase enclosure */}
                <mesh position={[0, 1.5, -0.01]}>
                  <boxGeometry args={[0.8, 1.54, 0.66]} />
                  <meshPhysicalMaterial
                    color="#eef6f7"
                    roughness={0.08}
                    metalness={0.04}
                    transparent
                    opacity={0.14}
                    depthWrite={false}
                  />
                </mesh>

                {/* Representative Traditional Attire inside Each Cultural Booth */}
                <group position={[0, 0.72, 0.03]}>
                  {country.id === 'china' && <MingHanfuGarment />}
                  {country.id === 'japan' && <JapaneseKimonoGarment />}
                  {country.id === 'korea' && <KoreanHanbokGarment />}
                </group>

                {/* Crisp clickable booth badge showing Country & Garment */}
                {showFloatingLabels && selectedThemeId && (
                  <Html
                    position={[0, 2.58, 0]}
                    center
                    zIndexRange={[1, 5]}
                    distanceFactor={6.5}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCountry(country.id);
                      }}
                      onMouseEnter={() => onHoverCountry(country.id)}
                      onMouseLeave={() => onHoverCountry(null)}
                      className={`cursor-pointer border px-3 py-1.5 text-center transition-colors whitespace-nowrap ${
                        lit
                          ? 'border-[#e3c688] bg-[#182126] text-[#faf3e6] shadow-[0_0_20px_rgba(227,198,136,0.35)]'
                          : 'border-[#c9aa6c]/60 bg-[#101619]/95 text-[#efe8da] hover:border-[#e3c688]'
                      }`}
                    >
                      <div className="text-[11px] font-medium tracking-[0.16em]">
                        {country.name} · {country.nativeLabel}
                      </div>
                      <div className="text-[9.5px] tracking-wide text-[#d9bd82]">
                        {BOOTH_GARMENT_LABEL[country.id]}
                      </div>
                    </button>
                  </Html>
                )}
              </group>
            </group>
          );
        })}
      </group>
    </group>
  );
}
