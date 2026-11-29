import filmGrandparentsImg from '../assets/images/create_film_grandparents_1795970210002.jpg';
import filmDailyTraditionsImg from '../assets/images/create_film_daily_traditions_1795970211522.jpg';
import storyPhotoEssayImg from '../assets/images/create_story_photo_essay_1795970211214.jpg';
import podcastCoverImg from '../assets/images/create_podcast_cover_1795970211189.jpg';
import posterHeritageImg from '../assets/images/create_poster_heritage_1795970211778.jpg';
import collabPavilionImg from '../assets/images/create_collab_pavilion_1795970211748.jpg';
import type { ForumCountry } from './dialogueForum';

export interface FilmProject {
  id: string;
  title: string;
  themeCategory:
    | 'Traditional Culture in Our Daily Lives'
    | 'Stories from Our Grandparents'
    | 'A Day in the Life of Young People'
    | 'Cultural Traditions Through Young Eyes';
  participatingCountries: ForumCountry[];
  creativeTeam: string;
  duration: string;
  shortDescription: string;
  coverImage: string;
  accentColor: string;
  chapters: Array<{
    time: string;
    title: string;
    caption: string;
    moodFreq: number;
  }>;
  directorNote: string;
  isSample: true;
}

export interface DigitalStoryProject {
  id: string;
  format:
    | 'Digital Photo Essay'
    | 'Illustrated Cultural Narrative'
    | 'Interactive Cultural Story'
    | 'Multimedia Storytelling Project';
  title: string;
  participatingCountries: ForumCountry[];
  creatorInfo: string;
  shortIntroduction: string;
  coverImage: string;
  slides: Array<{
    plate: string;
    heading: string;
    narrative: string;
    visualCaption: string;
    choiceQuestion?: string;
    choiceOptions?: string[];
  }>;
  isSample: true;
}

export interface AudioStoryEpisode {
  id: string;
  category:
    | 'Cultural Interview'
    | 'Youth Conversation'
    | 'Oral History Recording'
    | 'Multilingual Audio Story';
  title: string;
  participants: string;
  participatingCountries: ForumCountry[];
  language: string;
  durationSeconds: number;
  durationLabel: string;
  shortDescription: string;
  coverImage: string;
  scaleNotes: number[];
  transcriptHighlights: Array<{
    time: string;
    speaker: string;
    line: string;
  }>;
  isSample: true;
}

export interface VisualArtworkItem {
  id: string;
  category:
    | 'Cultural Heritage Poster'
    | 'Traditional Patterns Reimagined'
    | 'East Asian Visual Story'
    | 'Youth Photography'
    | 'Digital Illustration';
  title: string;
  creator: string;
  country: ForumCountry | 'TRILATERAL TEAM';
  medium: string;
  image: string;
  creativeConcept: string;
  isSample: true;
}

export interface CollaborativeProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  participatingCountries: ForumCountry[];
  teamMembers: Array<{
    name: string;
    country: ForumCountry;
    role: string;
  }>;
  coverImage: string;
  background: string;
  creativeProcess: string[];
  finalOutput: string;
  outputHighlights: string[];
  projectReflection: string;
  isSample: true;
}

export const SHORT_FILMS: FilmProject[] = [
  {
    id: 'film-grandparents',
    title: 'Clay, Steam & Morning Light',
    themeCategory: 'Stories from Our Grandparents',
    participatingCountries: ['CHINA', 'JAPAN'],
    creativeTeam: 'Directed by Lin Wei (CN) & Kenji Takahashi (JP) · Sample Team',
    duration: '06:40',
    shortDescription:
      'An intimate portrait of two elderly ceramicists in Jingdezhen and Mashiko whose wheel-turning rhythms echo across generations.',
    coverImage: filmGrandparentsImg,
    accentColor: '#d9a46f',
    chapters: [
      {
        time: '00:00',
        title: 'Opening: Sunlight on the Shoji Screen',
        caption: 'Morning dust settles on wooden shelves before the first kiln check.',
        moodFreq: 261.63,
      },
      {
        time: '02:15',
        title: 'Hands Remember What Words Forget',
        caption: 'Clay centered on the wheel without rushing—decades held in quiet posture.',
        moodFreq: 293.66,
      },
      {
        time: '04:30',
        title: 'Tea Shared with the Next Generation',
        caption: 'Grandchildren ask how an ancient glaze stays alive in modern kitchens.',
        moodFreq: 329.63,
      },
    ],
    directorNote:
      'Sample documentary project demonstrating how parallel filming in two studio workshops reveals shared devotion to tactile craft.',
    isSample: true,
  },
  {
    id: 'film-daily-traditions',
    title: 'Lanterns Across the Stone Bridge',
    themeCategory: 'Traditional Culture in Our Daily Lives',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    creativeTeam: 'Co-produced by Mei Lin (CN), Haruka Sato (JP) & Joon-ho Kim (KR) · Sample Team',
    duration: '08:15',
    shortDescription:
      'Three university friends wander an evening water garden comparing neighborhood night traditions, paper lanterns, and late-night snacks.',
    coverImage: filmDailyTraditionsImg,
    accentColor: '#8ec0ac',
    chapters: [
      {
        time: '00:00',
        title: 'Dusk Over the Canal',
        caption: 'Warm paper lanterns reflect on still water as classes end for the week.',
        moodFreq: 293.66,
      },
      {
        time: '03:10',
        title: 'Three Words for Evening Hospitality',
        caption: 'Walking side-by-side across the bridge, comparing hometown night markets.',
        moodFreq: 349.23,
      },
      {
        time: '06:00',
        title: 'Under One Moon',
        caption: 'A quiet conversation on carrying living traditions into unfamiliar cities.',
        moodFreq: 392.0,
      },
    ],
    directorNote:
      'Sample short film demonstrating trilateral co-direction where each participant wrote scenes inspired by their hometown.',
    isSample: true,
  },
  {
    id: 'film-young-eyes',
    title: 'Joinery & Luminous Paper',
    themeCategory: 'Cultural Traditions Through Young Eyes',
    participatingCountries: ['JAPAN', 'SOUTH KOREA'],
    creativeTeam: 'Directed by Ren Kobayashi (JP) & Minji Park (KR) · Sample Team',
    duration: '05:50',
    shortDescription:
      'Student architects and light artists transform traditional mortise-and-tenon wood joinery into an interactive projection pavilion.',
    coverImage: collabPavilionImg,
    accentColor: '#dfb46c',
    chapters: [
      {
        time: '00:00',
        title: 'Zero Nails, Endless Balance',
        caption: 'Testing hand-cut timber joints inside a dark gallery studio.',
        moodFreq: 329.63,
      },
      {
        time: '02:20',
        title: 'Projecting Stories Onto Hanji & Washi',
        caption: 'Light moves across translucent handmade fibers as visitors step near.',
        moodFreq: 392.0,
      },
      {
        time: '04:40',
        title: 'Opening Night Dialogue',
        caption: 'Young visitors trace shadows and share reflections on shared craftsmanship.',
        moodFreq: 440.0,
      },
    ],
    directorNote:
      'Sample exhibition film showcasing young makers reinterpreting architectural traditions through contemporary installation art.',
    isSample: true,
  },
  {
    id: 'film-day-in-life',
    title: '7:00 AM Rain on Quiet Tiles',
    themeCategory: 'A Day in the Life of Young People',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    creativeTeam: 'Trilateral Student Film Collective · Sample Team',
    duration: '07:20',
    shortDescription:
      'Split-screen morning routines in Hangzhou, Kyoto, and Busan—from steaming tea and subway platforms to sketchbooks in sunlit studios.',
    coverImage: storyPhotoEssayImg,
    accentColor: '#cf9372',
    chapters: [
      {
        time: '00:00',
        title: 'Morning Mist & Boiling Kettles',
        caption: 'Three kitchens wake up within the same hour across East Asia.',
        moodFreq: 261.63,
      },
      {
        time: '02:45',
        title: 'Crossing Old Alleys to Campus',
        caption: 'Bicycles, stone lanes, and morning greetings at corner bakeries.',
        moodFreq: 329.63,
      },
      {
        time: '05:15',
        title: 'Evening Video Call',
        caption: 'Comparing notes across time zones on what felt ordinary yet shared.',
        moodFreq: 392.0,
      },
    ],
    directorNote:
      'Sample observational film illustrating everyday student life across three cities without staged clichés.',
    isSample: true,
  },
];

export const DIGITAL_STORIES: DigitalStoryProject[] = [
  {
    id: 'ds-photo-essay',
    format: 'Digital Photo Essay',
    title: 'Where Rain Meets Slate & Bamboo',
    participatingCountries: ['CHINA', 'SOUTH KOREA'],
    creatorInfo: 'Photography & Text by Joon-ho Kim (KR) & Tang Hao (CN) · Sample',
    shortIntroduction:
      'A contemplative 3-plate visual essay exploring how rain transforms courtyards, stone drains, and bamboo groves across East Asian cities.',
    coverImage: storyPhotoEssayImg,
    slides: [
      {
        plate: 'CHAPTER 01',
        heading: 'The Curve That Guides the Rain',
        narrative:
          'Traditional eaves do more than shelter timber columns—they turn summer downpours into a visible curtain of silver drops framing the garden beyond.',
        visualCaption: 'Morning mist along dark ceramic roof tiles and wet granite flagstones.',
      },
      {
        plate: 'CHAPTER 02',
        heading: 'Listening in the Courtyard',
        narrative:
          'Walking slowly from Suzhou alleyways to Busan hillside shrines, both photographers noticed how stone pathways amplify the quiet rhythm of footsteps and bamboo leaves.',
        visualCaption: 'Rain-washed stone paving bordered by slender green bamboo.',
      },
      {
        plate: 'CHAPTER 03',
        heading: 'Slowing Down Urban Speed',
        narrative:
          'Even five minutes spent beside an open garden doorway reminds busy students that architecture can nurture stillness as much as efficiency.',
        visualCaption: 'Study notes and field reflections collected during the joint walk.',
      },
    ],
    isSample: true,
  },
  {
    id: 'ds-interactive-story',
    format: 'Interactive Cultural Story',
    title: 'Three Cups Before Midnight',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    creatorInfo: 'Interactive Narrative by Haruka Sato (JP) & Chen Siyu (CN) · Sample',
    shortIntroduction:
      'An interactive branching story set inside a moonlit garden pavilion where visitors choose which cultural conversation unfolds at the tea table.',
    coverImage: filmDailyTraditionsImg,
    slides: [
      {
        plate: 'SCENE 01',
        heading: 'Arrival at the Water Pavilion',
        narrative:
          'Lanterns glow above the reflecting pond. Three students unpack something small from home onto the round wooden table.',
        visualCaption: 'Dusk along the stone bridge leading to the Dialogue Pavilion.',
        choiceQuestion: 'Which item on the table do you ask about first?',
        choiceOptions: [
          'The celadon teacup wrapped in linen',
          'The hand-painted folding paper lantern',
          'The grandmother’s handwritten recipe card',
        ],
      },
      {
        plate: 'SCENE 02',
        heading: 'Stories Behind Everyday Objects',
        narrative:
          'Each small object opens a memory—of a summer festival, a quiet workshop, or an awkward first attempt at cooking a family dish far from home.',
        visualCaption: 'Shared conversation bridging three hometowns under one roof.',
      },
      {
        plate: 'SCENE 03',
        heading: 'Leaving a Shared Note',
        narrative:
          'Before parting for the night, the three friends sketch a collaborative map linking places they hope to visit together next spring.',
        visualCaption: 'Closing chapter of the interactive demonstration story.',
      },
    ],
    isSample: true,
  },
  {
    id: 'ds-illustrated',
    format: 'Illustrated Cultural Narrative',
    title: 'Cloud Motifs & Paper Threads',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    creatorInfo: 'Illustrated by Seoyeon Han (KR) & Zhou Yiran (CN) · Sample',
    shortIntroduction:
      'An illustrated visual narrative tracing how auspicious cloud scrollwork evolved across ceramics, textiles, and contemporary posters.',
    coverImage: posterHeritageImg,
    slides: [
      {
        plate: 'PANEL 01',
        heading: 'Clouds Carved in Wood & Jade',
        narrative:
          'Curving cloud motifs appear on temple beams, celadon vases, and festival textiles across all three countries—always symbolizing motion, breath, and good fortune.',
        visualCaption: 'Auspicious cloud geometry reimagined on textured rice paper.',
      },
      {
        plate: 'PANEL 02',
        heading: 'Translating Brushwork to Vector Lines',
        narrative:
          'By studying historical pattern books together, the illustrators preserved fluid hand-drawn irregularity inside crisp contemporary graphic layouts.',
        visualCaption: 'Layered celadon green, ink navy, and vermilion seal accents.',
      },
    ],
    isSample: true,
  },
  {
    id: 'ds-multimedia',
    format: 'Multimedia Storytelling Project',
    title: 'Hands of the Studio',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    creatorInfo: 'Multimedia Archive by Trilateral Makers Lab · Sample',
    shortIntroduction:
      'Combining still documentary photography, tool diagrams, and workshop notes celebrating young apprentices preserving traditional crafts.',
    coverImage: filmGrandparentsImg,
    slides: [
      {
        plate: 'STUDY 01',
        heading: 'Tools Shaped by Use',
        narrative:
          'Bamboo ribs, wooden calipers, and worn linen aprons tell the story of patient repetition—a vocabulary understood immediately across languages.',
        visualCaption: 'Ceramicist workshop beside sunlit wooden lattice screens.',
      },
      {
        plate: 'STUDY 02',
        heading: 'Digital Documentation Without Intrusion',
        narrative:
          'Young documentarians learn when to set down the camera, listen closely, and let craftspeople guide how their work is presented.',
        visualCaption: 'Collaborative field study notes from the studio.',
      },
    ],
    isSample: true,
  },
];

export const AUDIO_STORIES: AudioStoryEpisode[] = [
  {
    id: 'aud-1',
    category: 'Oral History Recording',
    title: 'Ep. 01 · Grandmothers’ Kitchens Across Three Seas',
    participants: 'Featuring families in Chengdu, Kyoto & Busan · Sample Audio',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    language: 'Mandarin · Japanese · Korean (English Notes)',
    durationSeconds: 185,
    durationLabel: '03:05',
    shortDescription:
      'Recorded kitchen ambient sounds and elder voices recalling winter fermented dishes, handmade noodles, and family stories.',
    coverImage: podcastCoverImg,
    scaleNotes: [261.63, 293.66, 329.63, 392.0, 440.0],
    transcriptHighlights: [
      {
        time: '00:18',
        speaker: 'Narrator (English Intro)',
        line: 'Three young producers placed microphones beside three family stoves—listening not only to recipes, but to memory.',
      },
      {
        time: '01:05',
        speaker: 'Grandmother · Chengdu (Sample)',
        line: 'You never measure warmth only with a spoon; you listen to the broth and watch who is waiting at the table.',
      },
      {
        time: '02:14',
        speaker: 'Youth Producers Reflection',
        line: 'Across all three recordings, laughter during small cooking mistakes sounded identical.',
      },
    ],
    isSample: true,
  },
  {
    id: 'aud-2',
    category: 'Youth Conversation',
    title: 'Ep. 02 · Living Between Neon Streets & Old Courtyards',
    participants: 'Tang Hao (CN), Aoi Nakamura (JP) & Doyun Choi (KR) · Sample',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    language: 'English (Multilingual Clips)',
    durationSeconds: 210,
    durationLabel: '03:30',
    shortDescription:
      'An unscripted late-evening conversation on how students navigate hyper-modern city life while staying connected to slower cultural spaces.',
    coverImage: filmDailyTraditionsImg,
    scaleNotes: [293.66, 329.63, 392.0, 440.0, 523.25],
    transcriptHighlights: [
      {
        time: '00:25',
        speaker: 'Doyun (Seoul)',
        line: 'My favorite study break is walking past an old stone wall right beside a subway exit—it resets my breathing.',
      },
      {
        time: '01:40',
        speaker: 'Aoi (Tokyo)',
        line: 'People assume tradition and convenience are opposites, yet young people weave them together daily.',
      },
      {
        time: '02:48',
        speaker: 'Tang Hao (Nanjing)',
        line: 'Hearing how similarly we decompress after exams made three distant cities feel like neighboring campuses.',
      },
    ],
    isSample: true,
  },
  {
    id: 'aud-3',
    category: 'Cultural Interview',
    title: 'Ep. 03 · Listening to Timber & Bamboo: Craft Interview',
    participants: 'Interviewed by Ren Kobayashi (JP) & Lin Wei (CN) · Sample',
    participatingCountries: ['CHINA', 'JAPAN'],
    language: 'Japanese · Mandarin · English',
    durationSeconds: 165,
    durationLabel: '02:45',
    shortDescription:
      'A young carpenter and bamboo weaver reflect on patience, tool care, and why tactile craft draws contemporary design students.',
    coverImage: filmGrandparentsImg,
    scaleNotes: [220.0, 261.63, 293.66, 329.63, 392.0],
    transcriptHighlights: [
      {
        time: '00:20',
        speaker: 'Apprentice Artisan (Sample)',
        line: 'Wood never forgets how hastily you cut it; slowing down at the start saves hours later.',
      },
      {
        time: '01:55',
        speaker: 'Student Interviewer',
        line: 'In an era of instant digital undo buttons, working with natural grain teaches joyful accountability.',
      },
    ],
    isSample: true,
  },
  {
    id: 'aud-4',
    category: 'Multilingual Audio Story',
    title: 'Ep. 04 · Letters Read Under One Moon',
    participants: 'Mixed Youth Ensemble (CN · JP · KR) · Sample',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    language: 'Mandarin · Japanese · Korean · English',
    durationSeconds: 195,
    durationLabel: '03:15',
    shortDescription:
      'Three short letters written to future exchange friends, woven into one layered multilingual soundscape with gentle pentatonic accompaniment.',
    coverImage: storyPhotoEssayImg,
    scaleNotes: [261.63, 329.63, 392.0, 440.0, 523.25],
    transcriptHighlights: [
      {
        time: '00:15',
        speaker: 'Voice 1 (Mandarin / English)',
        line: 'When you visit my city in autumn, I will show you where osmanthus blossoms scent the stone steps.',
      },
      {
        time: '01:22',
        speaker: 'Voice 2 (Japanese / English)',
        line: 'And when you arrive in Kyoto, let us share quiet roasted tea after the evening rain clears.',
      },
      {
        time: '02:30',
        speaker: 'Voice 3 (Korean / English)',
        line: 'In Seoul and Busan, the table is always wide enough for one more friend.',
      },
    ],
    isSample: true,
  },
];

export const VISUAL_ARTWORKS: VisualArtworkItem[] = [
  {
    id: 'art-1',
    category: 'Traditional Patterns Reimagined',
    title: 'Auspicious Clouds & Celadon Geometry',
    creator: 'Zhou Yiran (CN) & Seoyeon Han (KR) · Sample Artist Team',
    country: 'TRILATERAL TEAM',
    medium: 'Woodblock-inspired Digital Print on Textured Paper',
    image: posterHeritageImg,
    creativeConcept:
      'Merges Song-dynasty cloud scrollwork, Korean celadon glaze palettes, and crisp isometric lattice geometry to celebrate shared visual ancestry.',
    isSample: true,
  },
  {
    id: 'art-2',
    category: 'Youth Photography',
    title: 'Rain Over Dark Slate Eaves',
    creator: 'Joon-ho Kim (KR) · Sample Photographer',
    country: 'SOUTH KOREA',
    medium: '35mm Archival Documentary Photography',
    image: storyPhotoEssayImg,
    creativeConcept:
      'Captured at dawn after summer rain, highlighting the quiet geometry of curved ceramic roof tiles and living bamboo.',
    isSample: true,
  },
  {
    id: 'art-3',
    category: 'Digital Illustration',
    title: 'Three Acoustic Rings Over Ink Peaks',
    creator: 'Yuna Mori (JP) · Sample Illustrator',
    country: 'JAPAN',
    medium: 'Mixed Digital Sumi-Ink & Gold Foil Texture',
    image: podcastCoverImg,
    creativeConcept:
      'Three interlocking antique-gold sound rings symbolize balanced trilateral listening resting over timeless East Asian mountain horizons.',
    isSample: true,
  },
  {
    id: 'art-4',
    category: 'East Asian Visual Story',
    title: 'Lanterns on the Evening Bridge',
    creator: 'Mei Lin (CN) & Kenji Takahashi (JP) · Sample Collective',
    country: 'TRILATERAL TEAM',
    medium: 'Cinematic Still Print Series',
    image: filmDailyTraditionsImg,
    creativeConcept:
      'Explores friendship and unhurried dialogue in a moonlit water garden—contrasting cool twilight waters with warm lantern light.',
    isSample: true,
  },
  {
    id: 'art-5',
    category: 'Cultural Heritage Poster',
    title: 'Hands at the Shoji Wheel',
    creator: 'Haruka Sato (JP) · Sample Photographer',
    country: 'JAPAN',
    medium: 'Editorial Documentary Frame',
    image: filmGrandparentsImg,
    creativeConcept:
      'Honors lifelong craftsmanship and the patient warmth of family studios bathed in diffused morning sunlight.',
    isSample: true,
  },
  {
    id: 'art-6',
    category: 'Cultural Heritage Poster',
    title: 'Joinery & Rice-Paper Light',
    creator: 'Trilateral Architecture & Media Studio · Sample',
    country: 'TRILATERAL TEAM',
    medium: 'Exhibition Installation Photograph',
    image: collabPavilionImg,
    creativeConcept:
      'Documents an experimental pavilion combining nail-free timber joinery with translucent multimedia projection curtains.',
    isSample: true,
  },
];

export const COLLABORATIVE_PROJECTS: CollaborativeProject[] = [
  {
    id: 'collab-pavilion',
    index: 'PROJECT 01',
    title: 'Pavilion of Shared Joinery & Light',
    subtitle: 'Trilateral Architecture, Craft & Projection Installation',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    teamMembers: [
      { name: 'Lin Wei', country: 'CHINA', role: 'Timber Joinery & Courtyard Spatial Lead' },
      { name: 'Ren Kobayashi', country: 'JAPAN', role: 'Washi Paper Light Membranes & Tectonics' },
      { name: 'Minji Park', country: 'SOUTH KOREA', role: 'Hanji Textile Integration & Visual Motion' },
    ],
    coverImage: collabPavilionImg,
    background:
      'Born from Session 01 of the Youth Roundtable, three design students asked whether ancient nail-free East Asian wood joinery could support an airy, transportable storytelling pavilion for campus courtyards.',
    creativeProcess: [
      'Phase 1 — Shared Research: Exchanged scaled CAD drawings of mortise-and-tenon joints from Suzhou pavilions, Kyoto temples, and Korean hanok eaves.',
      'Phase 2 — Material Blending: Combined interlocking oak beams with suspended translucent sheets crafted from Korean hanji and Japanese washi fibers.',
      'Phase 3 — Co-Curated Projections: Projected youth-recorded interviews and ink-wash textures onto the glowing paper sails.',
    ],
    finalOutput:
      'A modular 1:5 architectural prototype and full multimedia documentation deck exhibited inside the Create Hall.',
    outputHighlights: [
      'Zero-adhesive interlocking wooden frame assembled in under 45 minutes',
      'Three-language projection script featuring youth voices from all three countries',
      'Open-source joinery diagram shared for student design clubs',
    ],
    projectReflection:
      'Working across three architectural vocabularies taught us that subtle differences in beam proportions actually made the joint structure stronger—each perspective solved a blind spot the others hadn’t noticed.',
    isSample: true,
  },
  {
    id: 'collab-soundmap',
    index: 'PROJECT 02',
    title: 'Three Cities, One Courtyard Soundscape',
    subtitle: 'Co-Produced Multilingual Documentary & Audio Archive',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    teamMembers: [
      { name: 'Tang Hao', country: 'CHINA', role: 'Field Recording & Mandarin Story Editor' },
      { name: 'Kenji Takahashi', country: 'JAPAN', role: 'Film Editing & Sound Mixing' },
      { name: 'Eunji Song', country: 'SOUTH KOREA', role: 'Oral History Producer & Subtitling' },
    ],
    coverImage: filmDailyTraditionsImg,
    background:
      'Instead of filming separate national spotlights, this collective wanted to weave morning street markets, garden rain, and family kitchen conversations from three cities into one continuous audiovisual journey.',
    creativeProcess: [
      'Phase 1 — Simultaneous Field Day: All three members recorded dawn-to-dusk ambient sound and 35mm stills on the exact same Saturday.',
      'Phase 2 — Cross-Editing: Tang Hao edited Seoul footage, Eunji arranged Kyoto audio, and Kenji scored Nanjing street scenes—deliberately trading hometowns.',
      'Phase 3 — Trilingual Review: Hosted a live listening session to refine translations so emotional nuances stayed intact.',
    ],
    finalOutput:
      'An 8-minute split-screen documentary essay paired with a 4-episode interactive oral history archive.',
    outputHighlights: [
      'Cross-edited by teammates outside their own country to foster fresh empathy',
      'Synchronized trilingual subtitle and transcript layer',
      'Live playable excerpts integrated directly inside Zone 03',
    ],
    projectReflection:
      'Letting a teammate from another country edit your hometown footage feels vulnerable at first—and then deeply rewarding when you see how gently and attentively they treat your memories.',
    isSample: true,
  },
  {
    id: 'collab-patternbook',
    index: 'PROJECT 03',
    title: 'Living Patterns: A Contemporary East Asian Design Zine',
    subtitle: 'Joint Graphic Design, Textile & Photography Anthology',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    teamMembers: [
      { name: 'Zhou Yiran', country: 'CHINA', role: 'Calligraphy & Cloud Motif Direction' },
      { name: 'Yuna Mori', country: 'JAPAN', role: 'Editorial Grid & Illustration' },
      { name: 'Seoyeon Han', country: 'SOUTH KOREA', role: 'Natural Dye Palettes & Print Layout' },
    ],
    coverImage: posterHeritageImg,
    background:
      'Traditional textiles, ceramic glazes, and window lattices share ancient geometric grammar across East Asia, yet young designers rarely have a shared visual anthology contrasting them side-by-side.',
    creativeProcess: [
      'Phase 1 — Motif Inventory: Cataloged cloud scrolls, octagonal lattice screens, and indigo/celadon natural dye recipes from museum visits.',
      'Phase 2 — Reinterpretation Sprints: Paired each historical motif with a contemporary poster or everyday student product mockup.',
      'Phase 3 — Open Critique: Shared drafts in the Dialogue space to ensure respectful cultural attribution throughout.',
    ],
    finalOutput:
      'A 24-page digital exhibition anthology and 6 large-format heritage posters displayed on the Visual Arts Wall.',
    outputHighlights: [
      'Balanced visual credit and historical provenance notes across China, Japan, and South Korea',
      'Accessible typography pairing classical serif headings with crisp modern captions',
      'High-contrast archival exhibition plates viewable in the Visual Arts Gallery',
    ],
    projectReflection:
      'When we put our color palettes side-by-side on one canvas—Hanbok jade, Kyoto indigo, Ming vermilion—none competed with the others. Together they looked like a single garden at dusk.',
    isSample: true,
  },
];
