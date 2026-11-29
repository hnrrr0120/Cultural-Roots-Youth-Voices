export type ForumCountry = 'CHINA' | 'JAPAN' | 'SOUTH KOREA';

export interface YouthVoiceCard {
  id: string;
  country: ForumCountry;
  nativeCountry: string;
  topic: string;
  shortStatement: string;
  authorLabel: string;
  city: string;
  fullReflection: string[];
  questionForVisitors: string;
  isSample: true;
}

export type ConversationThemeId =
  | 'cultural-identity'
  | 'tradition-modern-life'
  | 'youth-social-media'
  | 'cultural-stereotypes'
  | 'shared-future';

export interface ConversationPerspective {
  id: string;
  country: ForumCountry;
  participant: string;
  statement: string;
  isSample: boolean;
}

export interface ConversationTheme {
  id: ConversationThemeId;
  index: string;
  title: string;
  subtitle: string;
  introduction: string;
  mainQuestion: string;
  followUpQuestions: string[];
  reflectionPrompt: string;
  samplePerspectives: ConversationPerspective[];
}

export interface StereotypePromptCard {
  id: string;
  index: string;
  question: string;
  contextNote: string;
  sampleReflections: Array<{
    country: ForumCountry;
    speaker: string;
    perspective: string;
  }>;
}

export interface RoundtableEvent {
  id: string;
  index: string;
  title: string;
  topic: string;
  dateLabel: string;
  format: string;
  participatingCountries: ForumCountry[];
  shortSummary: string;
  fullSummary: string[];
  keyOutcomes: string[];
  participantTakeaways: Array<{
    country: ForumCountry;
    participant: string;
    quote: string;
  }>;
  isSample: true;
}

export const YOUTH_VOICES: YouthVoiceCard[] = [
  {
    id: 'yv-cn-1',
    country: 'CHINA',
    nativeCountry: '中国',
    topic: 'Living Craft & Architecture',
    shortStatement:
      'When we repair old timber courtyards with digital modeling, we are not freezing the past—we are giving it room to breathe.',
    authorLabel: 'Lin Wei · Architecture Student (Sample Participant)',
    city: 'Hangzhou',
    fullReflection: [
      'Growing up near Suzhou and Hangzhou, classical gardens always felt like quiet museums you were not supposed to touch. It was only during a university restoration studio that I noticed how practical every curve of a moon gate or rain eave actually is.',
      'Talking with architecture peers from Kyoto and Jeonju changed how I view heritage preservation. Despite different timber proportions and roof pitches, all three traditions treat emptiness, water, and seasonal light as living materials rather than ornament.',
    ],
    questionForVisitors:
      'Which traditional space in your city feels most alive to your generation today?',
    isSample: true,
  },
  {
    id: 'yv-jp-1',
    country: 'JAPAN',
    nativeCountry: '日本',
    topic: 'Everyday Rituals & Tea',
    shortStatement:
      'Making tea slowly with friends from Beijing and Seoul taught me that hospitality speaks clearest in small gestures.',
    authorLabel: 'Haruka Sato · Cultural Studies Undergraduate (Sample Participant)',
    city: 'Kyoto',
    fullReflection: [
      'In fast-paced university life, traditional tea culture can seem overly formal or intimidating even to young people in Japan. Yet when our trilateral exchange group gathered around a simple wooden table, formality dissolved into curiosity.',
      'Comparing Chinese gongfu tea, Japanese sencha, and Korean darye showed us how similar utensils carry distinct rhythms. None of us had to abandon modern life to appreciate a quiet shared cup.',
    ],
    questionForVisitors:
      'What small daily ritual helps you slow down and connect with others?',
    isSample: true,
  },
  {
    id: 'yv-kr-1',
    country: 'SOUTH KOREA',
    nativeCountry: '대한민국',
    topic: 'Modern Hanbok & Identity',
    shortStatement:
      'Wearing reimagined hanbok on campus isn’t nostalgia—it is a way of saying heritage belongs in the street, not behind glass.',
    authorLabel: 'Minji Park · Textile Design Student (Sample Participant)',
    city: 'Seoul',
    fullReflection: [
      'For years I saw hanbok only during childhood holidays. Today, young Korean designers are pairing traditional silhouettes and breathable ramie fabrics with everyday denim and studio wear.',
      'When I met Hanfu and Kimono enthusiasts in our online forum, we spent hours comparing collar lines, sleeve curves, and natural dyeing techniques. Respecting each garment’s distinct roots made our conversations deeper and warmer.',
    ],
    questionForVisitors:
      'How do young designers in your community reinterpret traditional clothing?',
    isSample: true,
  },
  {
    id: 'yv-cn-2',
    country: 'CHINA',
    nativeCountry: '中国',
    topic: 'Family Memory & Dialect',
    shortStatement:
      'Recording my grandmother’s kitchen songs made me realize how much unspoken history lives in local dialects.',
    authorLabel: 'Anonymous Youth Participant · Chengdu (Sample)',
    city: 'Chengdu',
    fullReflection: [
      'Like many students who moved away for college, I used to switch exclusively to standard accents online and rarely thought about my hometown dialect. Last winter I began recording short audio memos of my grandmother explaining Lunar New Year dishes.',
      'Sharing those clips with Japanese and Korean peers revealed striking parallels—many of them also felt the urgency of preserving their grandparents’ regional expressions before they fade.',
    ],
    questionForVisitors:
      'Is there a phrase or song from your family that you hope never disappears?',
    isSample: true,
  },
  {
    id: 'yv-jp-2',
    country: 'JAPAN',
    nativeCountry: '日本',
    topic: 'Beyond Online Headlines',
    shortStatement:
      'One honest late-night conversation over ramen dismantled ten assumptions I didn’t even realize I carried.',
    authorLabel: 'Kenji Takahashi · Media & Film Student (Sample Participant)',
    city: 'Osaka',
    fullReflection: [
      'On social media, cross-border stories are often compressed into loud headlines that emphasize friction. Before joining a trilateral youth camp, I worried that cultural conversations would feel guarded.',
      'Instead, once we started filming everyday routines together—morning commutes, convenience store snacks, study stress—our differences became points of genuine humor and mutual care.',
    ],
    questionForVisitors:
      'When did a face-to-face conversation surprise your expectations about another culture?',
    isSample: true,
  },
  {
    id: 'yv-kr-2',
    country: 'SOUTH KOREA',
    nativeCountry: '대한민국',
    topic: 'Neighborhoods & Memory',
    shortStatement:
      'Preserving heritage isn’t only about grand palaces; it’s about corner bookshops, alley trees, and shared tables.',
    authorLabel: 'Joon-ho Kim · Documentary Photographer (Sample Participant)',
    city: 'Busan',
    fullReflection: [
      'During a collaborative photo walk in Busan’s hillside neighborhoods, I realized young people across East Asia share similar anxieties about rapid urban redevelopment and disappearing community spaces.',
      'Our visual archive aims to celebrate modest everyday architecture alongside historic landmarks, inviting youth from all three countries to document what makes a neighborhood feel like home.',
    ],
    questionForVisitors:
      'What ordinary place in your neighborhood deserves to be remembered?',
    isSample: true,
  },
];

export const CONVERSATION_THEMES: ConversationTheme[] = [
  {
    id: 'cultural-identity',
    index: '01',
    title: 'Cultural Identity',
    subtitle: 'Belonging across roots, language, and global youth culture',
    introduction:
      'Young people in China, Japan, and South Korea navigate layered identities—shaped by regional heritage, national history, and a deeply interconnected digital world. This space invites nuanced reflection beyond rigid labels.',
    mainQuestion:
      'How do you balance inherited cultural roots with the global, hybrid influences of modern youth life?',
    followUpQuestions: [
      'Which cultural traditions feel personal to you rather than inherited out of obligation?',
      'How does your sense of cultural identity shift when meeting peers from neighboring countries?',
      'Can shared regional aesthetics coexist peacefully with distinct national pride?',
    ],
    reflectionPrompt:
      'Reflect on a moment when you felt both deeply rooted in your own culture and unexpectedly connected to someone from another.',
    samplePerspectives: [
      {
        id: 'cp-ci-1',
        country: 'CHINA',
        participant: 'Zhou Yiran · Sample Perspective',
        statement:
          'Identity feels less like a fixed museum label and more like a flowing river—rooted in calligraphy and family festivals, yet constantly enriched by contemporary design and music.',
        isSample: true,
      },
      {
        id: 'cp-ci-2',
        country: 'JAPAN',
        participant: 'Aoi Nakamura · Sample Perspective',
        statement:
          'Living abroad for a semester made me notice how much subtle seasonal awareness shapes my outlook, even when I am wearing headphones and coding in a café.',
        isSample: true,
      },
      {
        id: 'cp-ci-3',
        country: 'SOUTH KOREA',
        participant: 'Seoyeon Han · Sample Perspective',
        statement:
          'Contemporary Korean culture thrives precisely because it dialogues with tradition rather than hiding it. Seeing peers across East Asia explore their own roots in parallel is inspiring.',
        isSample: true,
      },
    ],
  },
  {
    id: 'tradition-modern-life',
    index: '02',
    title: 'Tradition in Modern Life',
    subtitle: 'Adapting rituals, architecture, and craft for busy cities',
    introduction:
      'Does preserving tradition require keeping everything unchanged, or does adaptation keep heritage alive? Young architects, cooks, and designers across East Asia face this creative tension every day.',
    mainQuestion:
      'When traditional customs enter modern apartments, campuses, and digital tools, what should remain sacred—and what should evolve?',
    followUpQuestions: [
      'Are simplified modern rituals still meaningful ways to honor seasonal festivals?',
      'How can traditional craftsmanship stay economically sustainable for young artisans?',
      'Which everyday habit from your grandparents’ generation would improve modern life?',
    ],
    reflectionPrompt:
      'Consider one traditional practice you have adapted—or wish to adapt—to fit your daily rhythm.',
    samplePerspectives: [
      {
        id: 'cp-tm-1',
        country: 'JAPAN',
        participant: 'Ren Kobayashi · Sample Perspective',
        statement:
          'Joinery techniques from old wooden shrines are now inspiring modular furniture for tiny Tokyo apartments—tradition survives when it solves real modern needs.',
        isSample: true,
      },
      {
        id: 'cp-tm-2',
        country: 'SOUTH KOREA',
        participant: 'Doyun Choi · Sample Perspective',
        statement:
          'Even if we celebrate holidays in smaller nuclear households, cooking one traditional soup together preserves the warmth and memory behind the ritual.',
        isSample: true,
      },
      {
        id: 'cp-tm-3',
        country: 'CHINA',
        participant: 'Chen Siyu · Sample Perspective',
        statement:
          'In Chengdu, young baristas are opening tea-coffee courtyards inside historic lanes, turning quiet heritage spaces into everyday gathering spots for students.',
        isSample: true,
      },
    ],
  },
  {
    id: 'youth-social-media',
    index: '03',
    title: 'Youth and Social Media',
    subtitle: 'Algorithms, short video trends, and cross-border storytelling',
    introduction:
      'Short videos, illustrations, and podcasts connect young creators in Beijing, Tokyo, and Seoul within seconds—yet algorithms can also amplify misunderstandings or flatten nuanced cultures into clichés.',
    mainQuestion:
      'How can young creators use social media to build genuine cross-cultural empathy instead of fueling polarized clicks?',
    followUpQuestions: [
      'What cultural stories deserve slower, deeper formats than 15-second clips?',
      'Have you discovered traditions from neighboring countries through independent youth creators?',
      'How do translation gaps or comment sections shape how we interpret each other online?',
    ],
    reflectionPrompt:
      'Think about an online cultural post that taught you something genuine—what made it respectful and memorable?',
    samplePerspectives: [
      {
        id: 'cp-sm-1',
        country: 'SOUTH KOREA',
        participant: 'Hyunwoo Kang · Sample Perspective',
        statement:
          'Vloggers who film ordinary routines—grocery markets, rainy walks, study desks—humanize neighboring cities far better than sensational news clips.',
        isSample: true,
      },
      {
        id: 'cp-sm-2',
        country: 'CHINA',
        participant: 'Mei Lin · Sample Perspective',
        statement:
          'Adding thoughtful bilingual or trilingual subtitles and citing cultural origins builds trust and invites respectful curiosity in the comments.',
        isSample: true,
      },
      {
        id: 'cp-sm-3',
        country: 'JAPAN',
        participant: 'Yuna Mori · Sample Perspective',
        statement:
          'Smaller collaborative communities—like shared illustration challenges or pen-pal zines—foster much kinder dialogue than viral outrage feeds.',
        isSample: true,
      },
    ],
  },
  {
    id: 'cultural-stereotypes',
    index: '04',
    title: 'Cultural Stereotypes',
    subtitle: 'Unlearning oversimplified images through direct dialogue',
    introduction:
      'Stereotypes often begin when complex societies are reduced to a handful of repeated tropes—from rigid work clichés to assumptions about humor, shyness, or cultural homogeneity.',
    mainQuestion:
      'What happens when we replace secondhand generalizations about neighboring countries with direct, curious conversation?',
    followUpQuestions: [
      'Which external stereotype about your generation feels most disconnected from reality?',
      'How can we ask honest questions about another culture without sounding dismissive?',
      'Why do regional differences within each country often get overlooked internationally?',
    ],
    reflectionPrompt:
      'Write down one assumption you once held that dissolved after learning more or meeting someone in person.',
    samplePerspectives: [
      {
        id: 'cp-cs-1',
        country: 'CHINA',
        participant: 'Tang Hao · Sample Perspective',
        statement:
          'Visitors are often surprised by how diverse regional cultures, foods, and personalities are across China—there is no single template for "Chinese youth."',
        isSample: true,
      },
      {
        id: 'cp-cs-2',
        country: 'JAPAN',
        participant: 'Sora Watanabe · Sample Perspective',
        statement:
          'People often imagine Japanese youth as endlessly quiet and uniform, missing the vibrant humor, indie music, and candid debates happening in local spaces.',
        isSample: true,
      },
      {
        id: 'cp-cs-3',
        country: 'SOUTH KOREA',
        participant: 'Eunji Song · Sample Perspective',
        statement:
          'Behind polished global pop exports are young people seeking slower lives, independent bookstores, and honest conversations about community wellbeing.',
        isSample: true,
      },
    ],
  },
  {
    id: 'shared-future',
    index: '05',
    title: 'Our Shared Future',
    subtitle: 'Sustainability, aging communities, and trilateral collaboration',
    introduction:
      'Beyond heritage appreciation, young people across China, Japan, and South Korea face deeply intertwined future questions—climate resilience, urban design, digital ethics, and caring for aging societies.',
    mainQuestion:
      'What shared challenge or creative dream could Chinese, Japanese, and Korean youth tackle better together than apart?',
    followUpQuestions: [
      'How can traditional ecological wisdom inform sustainable East Asian cities?',
      'What kind of trilateral student projects or cultural labs would you want to join?',
      'How do shared stories today lay groundwork for peaceful cooperation tomorrow?',
    ],
    reflectionPrompt:
      'Imagine a collaborative project five years from now created equally by teams in all three countries—what would it make possible?',
    samplePerspectives: [
      {
        id: 'cp-sf-1',
        country: 'SOUTH KOREA',
        participant: 'Jihoon Bae · Sample Perspective',
        statement:
          'Regional climate resilience and sustainable urban gardens give our generation concrete, hopeful work where shared knowledge benefits everyone.',
        isSample: true,
      },
      {
        id: 'cp-sf-2',
        country: 'CHINA',
        participant: 'Xu Jiaqi · Sample Perspective',
        statement:
          'Co-creating open educational archives—documentaries, podcasts, and design toolkits—turns cultural exchange from a one-week event into a lasting resource.',
        isSample: true,
      },
      {
        id: 'cp-sf-3',
        country: 'JAPAN',
        participant: 'Daichi Fujimoto · Sample Perspective',
        statement:
          'When young filmmakers, architects, and storytellers know each other by first name, future collaboration becomes natural rather than extraordinary.',
        isSample: true,
      },
    ],
  },
];

export const STEREOTYPE_QUESTIONS: StereotypePromptCard[] = [
  {
    id: 'st-misunderstand',
    index: '01',
    question: 'What do people often misunderstand about your country?',
    contextNote:
      'Reveal sample youth reflections from all three countries, or record your own response below.',
    sampleReflections: [
      {
        country: 'CHINA',
        speaker: 'Sample Youth Voice · Nanjing',
        perspective:
          'People sometimes see only megacities or ancient dynasties, overlooking how deeply young people care about local community warmth, humor, and quiet everyday neighborhoods.',
      },
      {
        country: 'JAPAN',
        speaker: 'Sample Youth Voice · Sapporo',
        perspective:
          'Outsiders often view Japan as hyper-futuristic or overly rigid, forgetting regional warmth in smaller towns and how openly students question conventions.',
      },
      {
        country: 'SOUTH KOREA',
        speaker: 'Sample Youth Voice · Daegu',
        perspective:
          'Global headlines focus heavily on intense competition, yet many young Koreans are actively building slower, creative, community-centered ways of living.',
      },
    ],
  },
  {
    id: 'st-challenge',
    index: '02',
    question: 'Which stereotype would you most like to challenge?',
    contextNote:
      'Exploring nuances behind cultural clichés encourages empathy over quick assumptions.',
    sampleReflections: [
      {
        country: 'CHINA',
        speaker: 'Sample Youth Voice · Xi’an',
        perspective:
          'The idea that all young people think identically. Our generation spans dozens of subcultures, dialects, and independent artistic movements.',
      },
      {
        country: 'JAPAN',
        speaker: 'Sample Youth Voice · Fukuoka',
        perspective:
          'The assumption that politeness means indifference. Many Japanese youth care deeply about regional dialogue and look for authentic, unscripted friendships.',
      },
      {
        country: 'SOUTH KOREA',
        speaker: 'Sample Youth Voice · Gwangju',
        perspective:
          'That Korean culture is only sleek modern trends—our folk music, ceramics, and poetic storytelling run deep through contemporary youth art.',
      },
    ],
  },
  {
    id: 'st-changed',
    index: '03',
    question:
      'Has meeting someone from another country ever changed your perspective?',
    contextNote:
      'Direct personal encounters transform abstract cultural ideas into real human friendships.',
    sampleReflections: [
      {
        country: 'CHINA',
        speaker: 'Sample Youth Voice · Shanghai',
        perspective:
          'Collaborating with a Korean sound designer and Japanese animator on a short film showed me we shared the exact same childhood memories of late-night study snacks.',
      },
      {
        country: 'JAPAN',
        speaker: 'Sample Youth Voice · Yokohama',
        perspective:
          'Sharing a studio kitchen with Chinese and Korean exchange students made me realize how naturally humor and home cooking bridge language hesitation.',
      },
      {
        country: 'SOUTH KOREA',
        speaker: 'Sample Youth Voice · Incheon',
        perspective:
          'Hearing peers from Kyoto and Hangzhou describe their grandparents’ stories felt like hearing echoes of my own family history.',
      },
    ],
  },
];

export const ROUNDTABLE_INTRO = {
  eyebrow: 'Trilateral Youth Forum · Virtual Roundtable Series',
  title: 'Open Dialogue Across Shared Roots',
  description:
    'The Youth Roundtable convenes students, young artists, and community storytellers from China, Japan, and South Korea on equal footing—prioritizing active listening, mutual respect, and practical collaboration.',
};

export const ROUNDTABLE_EVENTS: RoundtableEvent[] = [
  {
    id: 'rt-1',
    index: 'SESSION 01',
    title: 'Reimagining Heritage Spaces for Young Citizens',
    topic: 'Architecture, Courtyards & Community Memory',
    dateLabel: 'Sample Forum Archive · Autumn Session',
    format: 'Trilateral Virtual Panel & Design Workshop',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    shortSummary:
      'Twelve architecture and humanities students compared adaptive reuse of historic wooden neighborhoods in Suzhou, Kyoto, and Jeonju.',
    fullSummary: [
      'Participants began by walking each other through three neighborhood case studies using hand-drawn sketches and field photographs. Rather than treating heritage architecture as untouchable monuments, teams focused on how libraries, tea rooms, and youth studios keep wooden structures maintained.',
      'A central theme emerged around spatial hospitality: low thresholds, shaded verandas, and small courtyards invite spontaneous conversation across generations.',
    ],
    keyOutcomes: [
      'Drafted a shared bilingual-trilingual glossary of East Asian timber & courtyard design terms.',
      'Proposed three low-intervention youth reading & exhibition corners adaptable for historic lanes.',
      'Launched a joint photo-sketchbook exchange documented in the CREATE gallery.',
    ],
    participantTakeaways: [
      {
        country: 'CHINA',
        participant: 'Lin Wei (Sample)',
        quote:
          'Seeing how Kyoto machiya townhouses host neighborhood craft labs inspired our courtyard prototype.',
      },
      {
        country: 'JAPAN',
        participant: 'Ren Kobayashi (Sample)',
        quote:
          'Chinese garden moon gates taught us how framing a view can turn a narrow alley into a welcoming threshold.',
      },
      {
        country: 'SOUTH KOREA',
        participant: 'Joon-ho Kim (Sample)',
        quote:
          'Hanok courtyard proportions reminded everyone that light, air, and human scale belong at the heart of urban design.',
      },
    ],
    isSample: true,
  },
  {
    id: 'rt-2',
    index: 'SESSION 02',
    title: 'Grandparents’ Voices: Oral History in the Digital Age',
    topic: 'Intergenerational Memory & Audio Storytelling',
    dateLabel: 'Sample Forum Archive · Winter Session',
    format: 'Trilateral Listening Circle',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    shortSummary:
      'Young podcasters and student journalists shared audio interviews with elders about seasonal food, childhood games, and changing cities.',
    fullSummary: [
      'Each participant brought a 90-second audio excerpt recorded with an elder relative, accompanied by translated transcripts. Listening to the warmth and laughter in regional dialects created an immediate emotional bond across the virtual room.',
      'Discussion centered on ethical storytelling—how to honor elders’ voices accurately, obtain thoughtful consent, and pair audio with subtle archival visuals.',
    ],
    keyOutcomes: [
      'Created a shared ethical interview checklist for youth oral history projects.',
      'Identified three common narrative threads: handmade winter foods, paper lanterns, and neighborly resilience.',
      'Seeded the collaborative multilingual audio series featured in CREATE Section 03.',
    ],
    participantTakeaways: [
      {
        country: 'CHINA',
        participant: 'Anonymous Participant · Chengdu (Sample)',
        quote:
          'Even without understanding every syllable of Japanese or Korean, everyone recognized the pride in a grandmother’s laughter.',
      },
      {
        country: 'JAPAN',
        participant: 'Haruka Sato (Sample)',
        quote:
          'Our elders’ stories share remarkably similar lessons about patience, thrift, and caring for neighbors.',
      },
      {
        country: 'SOUTH KOREA',
        participant: 'Eunji Song (Sample)',
        quote:
          'Recording oral histories before memories fade became our most meaningful reason to learn audio production.',
      },
    ],
    isSample: true,
  },
  {
    id: 'rt-3',
    index: 'SESSION 03',
    title: 'Beyond Algorithms: Designing Kinder Cross-Cultural Media',
    topic: 'Youth Media Literacy & Visual Storytelling',
    dateLabel: 'Sample Forum Archive · Spring Session',
    format: 'Interactive Fishbowl Dialogue',
    participatingCountries: ['CHINA', 'JAPAN', 'SOUTH KOREA'],
    shortSummary:
      'Independent illustrators, filmmakers, and students examined how short-form platforms shape regional perceptions—and how to craft calmer alternatives.',
    fullSummary: [
      'Opening with an anonymous poll on online stereotypes, participants analyzed why nuanced cultural context frequently disappears in fast-scrolling feeds. Teams then co-designed editorial formats centered on slow observation and joint authorship.',
      'Rather than avoiding difficult questions, the roundtable practiced "curious clarifying questions"—pausing to ask what a symbol or phrase means inside its local context.',
    ],
    keyOutcomes: [
      'Co-authored five principles for respectful cross-cultural captions and translations.',
      'Formed mixed three-country editorial pairs for collaborative visual essays.',
      'Established monthly open Q&A threads modeled in the Cross-Cultural Conversations hall.',
    ],
    participantTakeaways: [
      {
        country: 'CHINA',
        participant: 'Mei Lin (Sample)',
        quote:
          'Slowing down to co-edit one story with peers in Tokyo and Seoul removed the defensiveness common on social feeds.',
      },
      {
        country: 'JAPAN',
        participant: 'Kenji Takahashi (Sample)',
        quote:
          'Joint filmmaking puts all three voices behind the camera together instead of talking past one another.',
      },
      {
        country: 'SOUTH KOREA',
        participant: 'Hyunwoo Kang (Sample)',
        quote:
          'Shared creative curiosity is the strongest antidote to online clichés.',
      },
    ],
    isSample: true,
  },
];
