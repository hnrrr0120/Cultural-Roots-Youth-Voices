export type DiscoverThemeId =
  | 'festivals'
  | 'folk-crafts'
  | 'art-architecture'
  | 'food-everyday'
  | 'living-heritage';

export type CountryId = 'china' | 'japan' | 'korea';

export interface DiscoverTheme {
  id: DiscoverThemeId;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  scrollAccent: string;
  chineseBadge: string;
}

export interface CountryInfo {
  id: CountryId;
  name: string;
  nativeLabel: string;
  sealChar: string;
  accentColor: string;
  panelTone: string;
}

export interface ExhibitionSectionSlot {
  key: 'culturalBackground' | 'traditionalFolktales' | 'modernYouthViewpoints';
  index: string;
  label: string;
  placeholderSummary: string;
  curationPrompt: string;
}

export interface ExhibitionImageSlot {
  plate: string;
  title: string;
  captionPlaceholder: string;
  aspectHint: string;
}

export const DISCOVER_THEMES: DiscoverTheme[] = [
  {
    id: 'festivals',
    index: '01',
    title: 'Traditional Festivals & Celebrations',
    shortTitle: 'Festivals & Celebrations',
    description:
      'Explore traditional festivals, seasonal celebrations and cultural rituals.',
    scrollAccent: '#dfb46c',
    chineseBadge: '岁时节庆',
  },
  {
    id: 'folk-crafts',
    index: '02',
    title: 'Folk Customs & Traditional Crafts',
    shortTitle: 'Folk & Crafts',
    description:
      'Explore folk traditions, handicrafts, traditional clothing and local customs.',
    scrollAccent: '#cf9372',
    chineseBadge: '民俗工艺',
  },
  {
    id: 'art-architecture',
    index: '03',
    title: 'Art, Architecture & Aesthetics',
    shortTitle: 'Art & Aesthetics',
    description:
      'Explore traditional architecture, painting, gardens, music and artistic expression.',
    scrollAccent: '#8ec0ac',
    chineseBadge: '营造美学',
  },
  {
    id: 'food-everyday',
    index: '04',
    title: 'Food & Everyday Life',
    shortTitle: 'Food & Daily Life',
    description:
      'Explore food culture, family traditions, daily customs and social etiquette.',
    scrollAccent: '#d9a46f',
    chineseBadge: '饮食日常',
  },
  {
    id: 'living-heritage',
    index: '05',
    title: 'Living Heritage & Youth Perspectives',
    shortTitle: 'Living Heritage',
    description:
      'Explore how younger generations understand, preserve and reinterpret traditional cultural heritage.',
    scrollAccent: '#b9b4d9',
    chineseBadge: '青年传承',
  },
];

export const DISCOVER_COUNTRIES: CountryInfo[] = [
  {
    id: 'china',
    name: 'CHINA',
    nativeLabel: '中国',
    sealChar: '中',
    accentColor: '#d98c6c',
    panelTone: '#2c1e1a',
  },
  {
    id: 'japan',
    name: 'JAPAN',
    nativeLabel: '日本',
    sealChar: '日',
    accentColor: '#dfc07d',
    panelTone: '#25261f',
  },
  {
    id: 'korea',
    name: 'SOUTH KOREA',
    nativeLabel: '대한민국',
    sealChar: '韓',
    accentColor: '#8ec4b0',
    panelTone: '#1b2826',
  },
];

export function getCountryDetailSections(
  country: CountryInfo,
  theme: DiscoverTheme
): ExhibitionSectionSlot[] {
  return [
    {
      key: 'culturalBackground',
      index: '01',
      label: 'Cultural Background',
      placeholderSummary: `[Curatorial Placeholder] Historical lineage and cultural roots of ${country.name} within ${theme.title}.`,
      curationPrompt: 'Structured space for regional context, origins, and shared values.',
    },
    {
      key: 'traditionalFolktales',
      index: '02',
      label: 'Traditional Folktales',
      placeholderSummary: `[Folktale Archive Placeholder] Classic oral narratives, legends, and symbolic stories from ${country.name}.`,
      curationPrompt: 'Structured space for preserved folktales and allegorical motifs.',
    },
    {
      key: 'modernYouthViewpoints',
      index: '03',
      label: 'Viewpoints from Modern Young People',
      placeholderSummary: `[Youth Voices Placeholder] Contemporary reflections from young creators in ${country.name} reimagining ${theme.title}.`,
      curationPrompt: 'Open for trilateral youth dialogue, field notes, and personal stories.',
    },
  ];
}

export function getCountryImageSlots(
  country: CountryInfo,
  theme: DiscoverTheme
): ExhibitionImageSlot[] {
  return [
    {
      plate: 'PLATE 01',
      title: `${country.name} · Primary Exhibition Visual`,
      captionPlaceholder: `[Visual Slot 01] Representative heritage visual for ${theme.title}.`,
      aspectHint: 'Archival Plate',
    },
    {
      plate: 'PLATE 02',
      title: `${country.name} · Material & Ritual Study`,
      captionPlaceholder: `[Visual Slot 02] Symbolic craft, motif, or spatial detail.`,
      aspectHint: 'Detail Study',
    },
    {
      plate: 'PLATE 03',
      title: `${country.name} · Contemporary Youth Lens`,
      captionPlaceholder: `[Visual Slot 03] Modern reinterpretation by young participants.`,
      aspectHint: 'Youth Perspective',
    },
  ];
}

/** Local Z position inside DiscoverExhibitionHall (origin [-48, 0, -1]) for each theme's cultural booths */
export const THEME_STATION_Z: Record<DiscoverThemeId, number> = {
  festivals: 2.4,
  'folk-crafts': 1.0,
  'art-architecture': -0.4,
  'food-everyday': -1.8,
  'living-heritage': -3.2,
};

export const BOOTH_LOCAL_X: Record<CountryId, number> = {
  china: -1.25,
  japan: 0.05,
  korea: 1.35,
};

export const BOOTH_GARMENT_LABEL: Record<CountryId, string> = {
  china: 'Ming-style Hanfu · 明制汉服',
  japan: 'Kimono · 着物',
  korea: 'Hanbok · 한복',
};

export function getDiscoverCameraPreset(
  themeId: DiscoverThemeId | null,
  countryId: CountryId | null
): { position: [number, number, number]; target: [number, number, number] } {
  if (!themeId) {
    return {
      position: [-47.4, 1.85, 7.6],
      target: [-48.3, 1.65, -3.2],
    };
  }

  const worldZ = THEME_STATION_Z[themeId] - 1;
  if (countryId) {
    const boothWorldX = -48 + BOOTH_LOCAL_X[countryId];
    const boothWorldZ = worldZ + (countryId === 'japan' ? -0.1 : 0.25);
    return {
      position: [boothWorldX * 0.65 + -47.95 * 0.35, 1.72, boothWorldZ + 2.85],
      target: [boothWorldX, 1.48, boothWorldZ],
    };
  }

  return {
    position: [-47.95, 1.84, worldZ + 4.15],
    target: [-47.95, 1.46, worldZ - 0.1],
  };
}

