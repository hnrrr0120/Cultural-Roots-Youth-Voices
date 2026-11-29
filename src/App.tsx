import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CourtyardCanvas } from './components/courtyard/CourtyardCanvas';
import { CreateExperience } from './components/ui/CreateExperience';
import { DialogueExperience } from './components/ui/DialogueExperience';
import { DiscoverExhibition } from './components/ui/DiscoverExhibition';
import { LoadingOverlay } from './components/ui/LoadingOverlay';
import { NavigationInterface } from './components/ui/NavigationInterface';
import { WebGLFallback } from './components/ui/WebGLFallback';
import type { CountryId, DiscoverThemeId } from './data/discoverExhibition';
import type { ZoneId } from './types/courtyard';
import { probeWebGLCapabilities } from './utils/webglDetect';

export default function App() {
  const webglReport = useMemo(() => probeWebGLCapabilities(), []);
  const [contextLost, setContextLost] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const [activeZone, setActiveZone] = useState<ZoneId>('overview');
  const [hoveredZone, setHoveredZone] = useState<ZoneId | null>(null);
  const [transitionNonce, setTransitionNonce] = useState(0);

  // Discover Exhibition state (null theme on entry -> 5 gallery areas -> 3 booths appear on theme click)
  const [selectedThemeId, setSelectedThemeId] = useState<DiscoverThemeId | null>(null);
  const [selectedCountryId, setSelectedCountryId] = useState<CountryId | null>(null);
  const [hoveredCountryId, setHoveredCountryId] = useState<CountryId | null>(null);
  const [discoverMinimized, setDiscoverMinimized] = useState(false);
  const [dialogueMinimized, setDialogueMinimized] = useState(false);
  const [createMinimized, setCreateMinimized] = useState(false);

  const handleSelectZone = useCallback((zone: ZoneId) => {
    setActiveZone(zone);
    setTransitionNonce((n) => n + 1);
    setSelectedThemeId(null);
    setSelectedCountryId(null);
    setDiscoverMinimized(false);
    setDialogueMinimized(false);
    setCreateMinimized(false);
  }, []);

  const handleReturnCenter = useCallback(() => {
    setActiveZone('overview');
    setSelectedThemeId(null);
    setSelectedCountryId(null);
    setDiscoverMinimized(false);
    setDialogueMinimized(false);
    setCreateMinimized(false);
    setTransitionNonce((n) => n + 1);
  }, []);

  const handleSelectTheme = useCallback((themeId: DiscoverThemeId | null) => {
    setSelectedThemeId(themeId);
    setSelectedCountryId(null);
    setTransitionNonce((n) => n + 1);
  }, []);

  const handleSelectCountry = useCallback((countryId: CountryId | null) => {
    setSelectedCountryId(countryId);
    setTransitionNonce((n) => n + 1);
  }, []);

  const handleSelectCountryFrom3D = useCallback((countryId: CountryId) => {
    setSelectedCountryId(countryId);
    setDiscoverMinimized(false);
    setTransitionNonce((n) => n + 1);
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  if (!webglReport.available || contextLost) {
    return (
      <WebGLFallback
        reason={
          contextLost
            ? 'The WebGL graphics context was interrupted. Reload to restore the 3D cultural courtyard.'
            : undefined
        }
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#090e12]">
      <CourtyardCanvas
        activeZone={activeZone}
        hoveredZone={hoveredZone}
        transitionNonce={transitionNonce}
        isSoftwareGl={webglReport.isSoftwareGl}
        selectedThemeId={selectedThemeId}
        selectedCountryId={selectedCountryId}
        hoveredCountryId={hoveredCountryId}
        onSelectZone={handleSelectZone}
        onHoverZone={setHoveredZone}
        onSelectTheme={handleSelectTheme}
        onSelectCountry={handleSelectCountryFrom3D}
        onHoverCountry={setHoveredCountryId}
        onSceneReady={handleSceneReady}
        onContextLost={handleContextLost}
      />

      <NavigationInterface
        activeZone={activeZone}
        hoveredZone={hoveredZone}
        onSelectZone={handleSelectZone}
        onHoverZone={setHoveredZone}
        onReturnCenter={handleReturnCenter}
      />

      <AnimatePresence>
        {activeZone === 'discover' && (
          <DiscoverExhibition
            selectedThemeId={selectedThemeId}
            selectedCountryId={selectedCountryId}
            hoveredCountryId={hoveredCountryId}
            isMinimized={discoverMinimized}
            onSelectTheme={handleSelectTheme}
            onSelectCountry={handleSelectCountry}
            onHoverCountry={setHoveredCountryId}
            onToggleMinimize={() => setDiscoverMinimized((prev) => !prev)}
            onReturnCourtyard={handleReturnCenter}
          />
        )}
        {activeZone === 'dialogue' && (
          <DialogueExperience
            isMinimized={dialogueMinimized}
            onToggleMinimize={() => setDialogueMinimized((prev) => !prev)}
            onReturnCourtyard={handleReturnCenter}
          />
        )}
        {activeZone === 'create' && (
          <CreateExperience
            isMinimized={createMinimized}
            onToggleMinimize={() => setCreateMinimized((prev) => !prev)}
            onReturnCourtyard={handleReturnCenter}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>{!sceneReady && <LoadingOverlay />}</AnimatePresence>
    </main>
  );
}
