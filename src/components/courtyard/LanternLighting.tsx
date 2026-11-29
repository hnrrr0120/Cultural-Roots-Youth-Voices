import { GroundPathLantern, StoneGardenLantern } from './ArchitecturalPrimitives';

const PATHWAY_STONE_LANTERNS: Array<{ pos: [number, number, number]; scale: number }> = [
  { pos: [-11.8, 0, -10.2], scale: 0.78 },
  { pos: [11.8, 0, -10.2], scale: 0.78 },
  { pos: [-8.6, 0, 7.6], scale: 0.76 },
  { pos: [8.6, 0, 7.6], scale: 0.76 },
];

const GROUND_LANTERNS: Array<[number, number, number]> = [
  // Main Entrance promenade
  [-1.55, 0.08, 10.0],
  [1.55, 0.08, 10.0],
  [-1.55, 0.08, 12.8],
  [1.55, 0.08, 12.8],
  [-1.55, 0.08, 15.6],
  [1.55, 0.08, 15.6],
  // Along Discover stream bank & Moon Gate
  [-9.8, 0.06, -3.4],
  [-9.8, 0.06, 1.4],
  [-10.2, 0.06, -6.8],
  // Along Dialogue waterside stream & Moon Gate
  [9.05, 0.06, -3.5],
  [9.1, 0.06, 1.5],
  [9.2, 0.06, -7.0],
  // Along Create channel & approach
  [-1.6, 0.08, -9.2],
  [1.6, 0.08, -9.2],
  [-5.2, 0.08, -11.4],
  [5.2, 0.08, -11.4],
];

export function LanternLighting() {
  return (
    <group>
      {PATHWAY_STONE_LANTERNS.map((item, idx) => (
        <StoneGardenLantern
          key={`stone-${idx}`}
          position={item.pos}
          scale={item.scale}
          phaseOffset={idx * 0.85}
        />
      ))}

      {GROUND_LANTERNS.map((pos, idx) => (
        <GroundPathLantern key={`ground-${idx}`} position={pos} scale={0.92} />
      ))}

      {/* Warm Golden Water-Reflection Accent Lights beside streams & pond banks */}
      <pointLight
        position={[-10.5, 1.4, -1.0]}
        color="#ffbd63"
        intensity={2.4}
        distance={10}
        decay={2}
      />
      <pointLight
        position={[10.5, 1.4, -1.0]}
        color="#ffbd63"
        intensity={2.4}
        distance={10}
        decay={2}
      />
      <pointLight
        position={[0, 1.4, -10.5]}
        color="#ffc26c"
        intensity={2.6}
        distance={11}
        decay={2}
      />
    </group>
  );
}
