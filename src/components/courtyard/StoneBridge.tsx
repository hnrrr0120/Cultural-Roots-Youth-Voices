import { useMemo } from 'react';
import { createBridgeDeckGeometry } from '../../utils/proceduralGeometry';
import { GroundPathLantern } from './ArchitecturalPrimitives';

interface StoneBridgeProps {
  position: [number, number, number];
  rotationY?: number;
  span?: number;
  width?: number;
  archHeight?: number;
  withLanterns?: boolean;
}

/**
 * Traditional Chinese arched stone garden bridge with carved balustrades and lanterns.
 */
export function StoneBridge({
  position,
  rotationY = 0,
  span = 4.6,
  width = 1.8,
  archHeight = 0.56,
  withLanterns = true,
}: StoneBridgeProps) {
  const deckGeom = useMemo(
    () => createBridgeDeckGeometry(span, width, archHeight),
    [span, width, archHeight]
  );

  const railHalfZ = width * 0.46;
  const postXs = [-span * 0.36, -span * 0.18, 0, span * 0.18, span * 0.36];

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Main Arched Carved Granite Deck */}
      <mesh geometry={deckGeom} castShadow receiveShadow>
        <meshStandardMaterial color="#727c85" roughness={0.68} metalness={0.08} />
      </mesh>

      {/* Carved Granite Side Balustrades */}
      {[-railHalfZ, railHalfZ].map((rz, sideIdx) => (
        <group key={sideIdx} position={[0, 0, rz]}>
          {/* Curved Stone Posts along arch profile */}
          {postXs.map((px, pIdx) => {
            const t = (px + span * 0.5) / span;
            const py = Math.sin(t * Math.PI) * archHeight + 0.22;
            return (
              <group key={pIdx} position={[px, py, 0]}>
                <mesh position={[0, 0.22, 0]} castShadow>
                  <boxGeometry args={[0.12, 0.44, 0.12]} />
                  <meshStandardMaterial color="#808a94" roughness={0.72} />
                </mesh>
                <mesh position={[0, 0.48, 0]}>
                  <sphereGeometry args={[0.075, 10, 10]} />
                  <meshStandardMaterial color="#96a0a8" roughness={0.65} />
                </mesh>
              </group>
            );
          })}

          {/* Sloped Wooden/Stone Handrail Sections */}
          <mesh position={[0, archHeight + 0.48, 0]}>
            <boxGeometry args={[span * 0.72, 0.08, 0.11]} />
            <meshStandardMaterial color="#583324" roughness={0.5} metalness={0.1} />
          </mesh>
        </group>
      ))}

      {/* Small Warm Bridge Lanterns at ends */}
      {withLanterns && (
        <>
          <GroundPathLantern position={[-span * 0.44, 0.14, railHalfZ]} scale={0.75} />
          <GroundPathLantern position={[span * 0.44, 0.14, -railHalfZ]} scale={0.75} />
        </>
      )}
    </group>
  );
}
