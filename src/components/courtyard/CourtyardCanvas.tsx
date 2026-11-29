import { useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { CountryId, DiscoverThemeId } from '../../data/discoverExhibition';
import type { ZoneId } from '../../types/courtyard';
import { AtmosphericMist } from './AtmosphericMist';
import { CameraRig } from './CameraRig';
import { CentralGarden } from './CentralGarden';
import { CreateZone } from './CreateZone';
import { DialogueZone } from './DialogueZone';
import { DiscoverExhibitionHall } from './DiscoverExhibitionHall';
import { DiscoverZone } from './DiscoverZone';
import { EnvironmentalLighting } from './EnvironmentalLighting';
import { FlowingStream } from './FlowingStream';
import { GardenPaths } from './GardenPaths';
import { GardenVegetation } from './GardenVegetation';
import { LanternLighting } from './LanternLighting';
import { MainEntrance } from './MainEntrance';
import { Waterfall } from './Waterfall';

interface CourtyardCanvasProps {
  activeZone: ZoneId;
  hoveredZone: ZoneId | null;
  transitionNonce: number;
  isSoftwareGl: boolean;
  selectedThemeId: DiscoverThemeId | null;
  selectedCountryId: CountryId | null;
  hoveredCountryId: CountryId | null;
  onSelectZone: (zone: ZoneId) => void;
  onHoverZone: (zone: ZoneId | null) => void;
  onSelectTheme: (themeId: DiscoverThemeId) => void;
  onSelectCountry: (countryId: CountryId) => void;
  onHoverCountry: (countryId: CountryId | null) => void;
  onSceneReady: () => void;
  onContextLost: () => void;
}

export function CourtyardCanvas({
  activeZone,
  hoveredZone,
  transitionNonce,
  isSoftwareGl,
  selectedThemeId,
  selectedCountryId,
  hoveredCountryId,
  onSelectZone,
  onHoverZone,
  onSelectTheme,
  onSelectCountry,
  onHoverCountry,
  onSceneReady,
  onContextLost,
}: CourtyardCanvasProps) {
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasEl) return;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    canvasEl.addEventListener('webglcontextlost', handleLost);
    return () => {
      canvasEl.removeEventListener('webglcontextlost', handleLost);
    };
  }, [canvasEl, onContextLost]);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      gl.outputColorSpace = THREE.SRGBColorSpace;
      gl.toneMapping = THREE.ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.14;
      setCanvasEl(gl.domElement);
      // Allow a brief frame for PMREM and scene graph initialization before fading preloader
      requestAnimationFrame(() => {
        onSceneReady();
      });
    },
    [onSceneReady]
  );

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#132125]">
      <Canvas
        shadows={!isSoftwareGl}
        dpr={isSoftwareGl ? 1 : [1, 2]}
        camera={{ fov: 44, near: 0.2, far: 220, position: [0, 3.5, 33.5] }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
        }}
        onCreated={handleCreated}
      >
        <EnvironmentalLighting
          isSoftwareGl={isSoftwareGl}
          isDiscoverActive={activeZone === 'discover'}
        />

        <MainEntrance />
        <CentralGarden isSoftwareGl={isSoftwareGl} />
        <Waterfall position={[-9.6, 0, -13.0]} rotationY={0.38} />
        <FlowingStream />
        <GardenPaths />
        <GardenVegetation />
        <LanternLighting />
        <AtmosphericMist />

        <DiscoverZone
          isHovered={hoveredZone === 'discover'}
          isActive={activeZone === 'discover'}
          selectedThemeId={selectedThemeId}
          selectedCountryId={selectedCountryId}
          hoveredCountryId={hoveredCountryId}
          onSelect={() => onSelectZone('discover')}
          onHover={(hovered) => onHoverZone(hovered ? 'discover' : null)}
          onSelectCountry={onSelectCountry}
          onHoverCountry={onHoverCountry}
        />

        {activeZone === 'discover' && (
          <DiscoverExhibitionHall
            selectedThemeId={selectedThemeId}
            selectedCountryId={selectedCountryId}
            hoveredCountryId={hoveredCountryId}
            isSoftwareGl={isSoftwareGl}
            onSelectTheme={onSelectTheme}
            onSelectCountry={onSelectCountry}
            onHoverCountry={onHoverCountry}
          />
        )}

        <DialogueZone
          isHovered={hoveredZone === 'dialogue'}
          isActive={activeZone === 'dialogue'}
          onSelect={() => onSelectZone('dialogue')}
          onHover={(hovered) => onHoverZone(hovered ? 'dialogue' : null)}
        />

        <CreateZone
          isHovered={hoveredZone === 'create'}
          isActive={activeZone === 'create'}
          onSelect={() => onSelectZone('create')}
          onHover={(hovered) => onHoverZone(hovered ? 'create' : null)}
        />

        <CameraRig
          activeZone={activeZone}
          selectedThemeId={selectedThemeId}
          selectedCountryId={selectedCountryId}
          transitionNonce={transitionNonce}
          isSoftwareGl={isSoftwareGl}
        />
      </Canvas>
    </div>
  );
}
