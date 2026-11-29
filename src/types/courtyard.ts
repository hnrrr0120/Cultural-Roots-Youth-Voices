export type ZoneId = 'overview' | 'discover' | 'dialogue' | 'create' | 'entrance';

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface ZoneDefinition {
  id: ZoneId;
  index?: string;
  navLabel: string;
  title: string;
  subtitle: string;
  hoverDescription: string;
  reflection: string;
  camera: CameraPreset;
}

export const CAMERA_PRESETS: Record<ZoneId, CameraPreset> = {
  entrance: {
    position: [0, 3.5, 33.5],
    target: [0, 2.5, 9],
    fov: 44,
  },
  overview: {
    position: [0, 16.5, 27.5],
    target: [0, 1.9, -1.8],
    fov: 45,
  },
  discover: {
    position: [-47.4, 1.85, 7.6],
    target: [-48.3, 1.65, -3.2],
    fov: 45,
  },
  dialogue: {
    position: [7.4, 5.4, 8.6],
    target: [15.6, 2.2, -1.0],
    fov: 43,
  },
  create: {
    position: [0, 5.8, -3.2],
    target: [0, 2.7, -17.0],
    fov: 44,
  },
};

export const CULTURAL_ZONES: ZoneDefinition[] = [
  {
    id: 'discover',
    index: '01',
    navLabel: 'Discover',
    title: 'Discover',
    subtitle: 'Exploring Shared Roots',
    hoverDescription: 'Western Exhibition Garden · China, Japan & South Korea',
    reflection:
      'Enter through the moon gate into a tranquil bamboo garden housing three harmonious alcoves celebrating Chinese, Japanese, and Korean heritage.',
    camera: CAMERA_PRESETS.discover,
  },
  {
    id: 'dialogue',
    index: '02',
    navLabel: 'Dialogue',
    title: 'Dialogue',
    subtitle: 'Rethinking Traditions',
    hoverDescription: 'Eastern Lakeside Pavilion · Open Circle for Exchange',
    reflection:
      'An open-sided waterside pavilion resting over the reflecting pond, arranged in a welcoming circle for youth listening and mutual understanding.',
    camera: CAMERA_PRESETS.dialogue,
  },
  {
    id: 'create',
    index: '03',
    navLabel: 'Create',
    title: 'Create',
    subtitle: 'Sharing Our Stories',
    hoverDescription: 'Northern Contemporary Hall · Collaborative Story Lab',
    reflection:
      'Classical timber eaves meet luminous glass exhibition screens—a forward-looking gallery where youth craft shared cultural narratives.',
    camera: CAMERA_PRESETS.create,
  },
];

export const ZONE_BY_ID: Record<ZoneId, ZoneDefinition | undefined> = {
  overview: undefined,
  entrance: undefined,
  discover: CULTURAL_ZONES[0],
  dialogue: CULTURAL_ZONES[1],
  create: CULTURAL_ZONES[2],
};
