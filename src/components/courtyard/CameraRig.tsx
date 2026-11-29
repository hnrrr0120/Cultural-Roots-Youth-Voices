import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import {
  getDiscoverCameraPreset,
  type CountryId,
  type DiscoverThemeId,
} from '../../data/discoverExhibition';
import { CAMERA_PRESETS, type ZoneId } from '../../types/courtyard';

interface CameraRigProps {
  activeZone: ZoneId;
  selectedThemeId: DiscoverThemeId | null;
  selectedCountryId: CountryId | null;
  transitionNonce: number;
  isSoftwareGl: boolean;
}

// Pre-allocated scratch vectors (zero GC in useFrame)
const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

export function CameraRig({
  activeZone,
  selectedThemeId,
  selectedCountryId,
  transitionNonce,
  isSoftwareGl,
}: CameraRigProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  // Intro choreography phases: 0 = outside gate, 1 = gliding through gate, 2 = settling into overview
  const introStageRef = useRef<0 | 1 | 2 | 3>(0);
  const introTimerRef = useRef(0);
  const isTransitioningRef = useRef(true);
  const userInterruptedRef = useRef(false);

  // Place initial camera outside the Main Entrance before first frame
  useEffect(() => {
    const start = CAMERA_PRESETS.entrance;
    camera.position.set(start.position[0], start.position[1], start.position[2]);
    if (controlsRef.current) {
      controlsRef.current.target.set(start.target[0], start.target[1], start.target[2]);
      controlsRef.current.update();
    }
  }, [camera]);

  // Trigger smooth transition whenever zone, primary theme, secondary booth, or nonce changes
  useEffect(() => {
    if (transitionNonce === 0) return;
    introStageRef.current = 3; // cancel opening sequence
    userInterruptedRef.current = false;
    isTransitioningRef.current = true;
  }, [activeZone, selectedThemeId, selectedCountryId, transitionNonce]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const dt = Math.min(delta, 0.05);

    // Handle initial entrance glide sequence if not interrupted by user
    if (introStageRef.current < 3 && !userInterruptedRef.current) {
      introTimerRef.current += dt;
      const t = introTimerRef.current;

      if (t < 2.2) {
        // Phase 0 -> 1: Glide forward through the Gate of Cultures
        _desiredPos.set(0, 4.1, 14.2);
        _desiredTarget.set(0, 2.2, 0);
        const lambda = 1.65;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredPos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _desiredTarget.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _desiredTarget.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _desiredTarget.z, lambda, dt);
      } else {
        // Phase 2: Rise into wide-angle courtyard overview
        const overview = CAMERA_PRESETS.overview;
        _desiredPos.set(overview.position[0], overview.position[1], overview.position[2]);
        _desiredTarget.set(overview.target[0], overview.target[1], overview.target[2]);
        const lambda = 1.85;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredPos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _desiredTarget.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _desiredTarget.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _desiredTarget.z, lambda, dt);

        if (
          camera.position.distanceTo(_desiredPos) < 0.08 &&
          controls.target.distanceTo(_desiredTarget) < 0.08
        ) {
          introStageRef.current = 3;
          isTransitioningRef.current = false;
        }
      }

      controls.update();
      return;
    }

    // Handle zone & Discover booth preset smooth glide
    if (isTransitioningRef.current && !userInterruptedRef.current) {
      const preset =
        activeZone === 'discover'
          ? getDiscoverCameraPreset(selectedThemeId, selectedCountryId)
          : CAMERA_PRESETS[activeZone];
      _desiredPos.set(preset.position[0], preset.position[1], preset.position[2]);
      _desiredTarget.set(preset.target[0], preset.target[1], preset.target[2]);

      const lambda = activeZone === 'discover' ? 3.5 : 3.2;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredPos.x, lambda, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredPos.y, lambda, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredPos.z, lambda, dt);
      controls.target.x = THREE.MathUtils.damp(controls.target.x, _desiredTarget.x, lambda, dt);
      controls.target.y = THREE.MathUtils.damp(controls.target.y, _desiredTarget.y, lambda, dt);
      controls.target.z = THREE.MathUtils.damp(controls.target.z, _desiredTarget.z, lambda, dt);

      if (
        camera.position.distanceTo(_desiredPos) < 0.05 &&
        controls.target.distanceTo(_desiredTarget) < 0.05
      ) {
        isTransitioningRef.current = false;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!isSoftwareGl}
      dampingFactor={0.06}
      enablePan
      panSpeed={0.75}
      rotateSpeed={0.68}
      zoomSpeed={0.85}
      minDistance={activeZone === 'discover' ? 2.5 : 5.5}
      maxDistance={activeZone === 'discover' ? 16 : 46}
      minPolarAngle={0.22}
      maxPolarAngle={activeZone === 'discover' ? Math.PI * 0.52 : Math.PI * 0.465}
      onStart={() => {
        userInterruptedRef.current = true;
        isTransitioningRef.current = false;
        introStageRef.current = 3;
      }}
    />
  );
}
