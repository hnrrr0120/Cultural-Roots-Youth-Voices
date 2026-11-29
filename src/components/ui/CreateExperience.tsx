import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Film,
  Headphones,
  Image as ImageIcon,
  Layers,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AUDIO_STORIES,
  COLLABORATIVE_PROJECTS,
  DIGITAL_STORIES,
  SHORT_FILMS,
  VISUAL_ARTWORKS,
  type AudioStoryEpisode,
  type CollaborativeProject,
  type DigitalStoryProject,
  type FilmProject,
  type VisualArtworkItem,
} from '../../data/createGallery';
import { CinematicFilmPlayer } from './CinematicFilmPlayer';
import { ExhibitionMediaFrame } from './ExhibitionMediaFrame';
import { YouthAudioPlayer } from './YouthAudioPlayer';

type CreateSectionId =
  | 'collaborative'
  | 'films'
  | 'storytelling'
  | 'podcasts'
  | 'visual-arts';

interface CreateExperienceProps {
  isMinimized: boolean;
  onToggleMinimize: () => void;
  onReturnCourtyard: () => void;
}

const CREATE_SECTIONS: Array<{
  id: CreateSectionId;
  index: string;
  label: string;
  subtitle: string;
  featured?: boolean;
}> = [
  {
    id: 'films',
    index: '01',
    label: 'Short Films',
    subtitle: 'Documentaries',
  },
  {
    id: 'storytelling',
    index: '02',
    label: 'Digital Stories',
    subtitle: 'Multimedia Essays',
  },
  {
    id: 'podcasts',
    index: '03',
    label: 'Podcasts & Audio',
    subtitle: 'Oral Histories',
  },
  {
    id: 'visual-arts',
    index: '04',
    label: 'Visual Arts',
    subtitle: 'Posters & Photos',
  },
  {
    id: 'collaborative',
    index: '05',
    label: 'Collaborative Lab',
    subtitle: 'Trilateral Co-Creation',
    featured: true,
  },
];

const STORY_CHOICE_RESPONSES: Record<string, string> = {
  'The celadon teacup wrapped in linen':
    'Sample Story Branch: Minji unwraps the pale jade-green cup made by her aunt’s studio in Gangjin, comparing its crackle glaze with Longquan celadon from Zhejiang.',
  'The hand-painted folding paper lantern':
    'Sample Story Branch: Haruka opens a small cedar-ribbed lantern from her neighborhood summer festival, casting warm amber rings across the pavilion table.',
  'The grandmother’s handwritten recipe card':
    'Sample Story Branch: Lin Wei reads a smudged ginger-tea recipe written in vertical calligraphy—prompting all three friends to trade winter home remedies.',
};

export function CreateExperience({
  isMinimized,
  onToggleMinimize,
  onReturnCourtyard,
}: CreateExperienceProps) {
  // Start on Collaborative Projects (highlighted flagship section) or Films?
  // Let's default to 'collaborative' or 'films' — starting on 'collaborative' immediately spotlights the most important section, while all 5 tabs are 1 click away!
  const [activeSection, setActiveSection] =
    useState<CreateSectionId>('collaborative');

  // Detail selections
  const [selectedFilm, setSelectedFilm] = useState<FilmProject | null>(null);
  const [selectedStory, setSelectedStory] =
    useState<DigitalStoryProject | null>(null);
  const [storySlideIdx, setStorySlideIdx] = useState(0);
  const [storyChoice, setStoryChoice] = useState<string | null>(null);

  const [selectedEpisode, setSelectedEpisode] = useState<AudioStoryEpisode>(
    AUDIO_STORIES[0]
  );

  const [selectedArtworkIdx, setSelectedArtworkIdx] = useState<number | null>(
    null
  );

  const [selectedCollab, setSelectedCollab] =
    useState<CollaborativeProject | null>(null);

  const handleSwitchSection = (id: CreateSectionId) => {
    setActiveSection(id);
    setSelectedFilm(null);
    setSelectedStory(null);
    setStorySlideIdx(0);
    setStoryChoice(null);
    setSelectedArtworkIdx(null);
    setSelectedCollab(null);
  };

  const selectedArtwork: VisualArtworkItem | null =
    selectedArtworkIdx !== null
      ? VISUAL_ARTWORKS[selectedArtworkIdx] ?? null
      : null;

  if (isMinimized) {
    return (
      <div className="pointer-events-none fixed inset-x-0 top-24 z-20 flex justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto flex flex-wrap items-center gap-4 border border-[#c9aa6c]/45 bg-[#101619]/95 px-5 py-2.5 shadow-2xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] tracking-[0.22em] text-[#d9bd82] uppercase">
              03 · Create
            </span>
            <span className="font-display text-sm tracking-wide text-[#f2ece0]">
              Sharing Our Stories — Northern Contemporary Exhibition Hall
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleMinimize}
            className="inline-flex items-center gap-1.5 border border-[#c9aa6c]/55 bg-[#182126] px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#efe8da] uppercase hover:border-[#c9aa6c] transition-colors whitespace-nowrap shrink-0"
          >
            <Layers className="h-3.5 w-3.5 text-[#d9bd82]" />
            Open Create Gallery
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-24 bottom-6 z-20 flex items-center justify-center px-4 sm:px-8">
      <motion.section
        aria-label="Create — Sharing Our Stories"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto flex max-h-full w-full max-w-[1180px] flex-col overflow-hidden border border-[#c9aa6c]/40 bg-[#0f1518]/96 shadow-[0_28px_84px_rgba(0,0,0,0.82)]"
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c9aa6c]/75 to-transparent" />

        {/* Gallery Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-[#c9aa6c] uppercase">
              03 · CREATE — SHARING OUR STORIES
            </p>
            <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-medium tracking-[0.06em] text-[#f5efe3]">
              Contemporary Youth Multimedia Exhibition
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleMinimize}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-[#151d22] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#cfc6b6] uppercase transition-colors hover:border-[#c9aa6c]/60 hover:text-[#f5efe3] whitespace-nowrap shrink-0"
            >
              <Eye className="h-3.5 w-3.5 text-[#d9bd82]" />
              View 3D Hall
            </button>
            <button
              type="button"
              onClick={onReturnCourtyard}
              className="inline-flex items-center gap-1.5 border border-[#c9aa6c]/45 bg-[#182126] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#efe8da] uppercase transition-colors hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
            >
              <Compass className="h-3.5 w-3.5 text-[#d9bd82]" />
              Courtyard
            </button>
          </div>
        </div>

        {/* Five Exhibition Category Tabs */}
        <div className="grid grid-cols-2 border-b border-white/10 bg-[#12181d] sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {CREATE_SECTIONS.map((sec) => {
            const isSelected = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSwitchSection(sec.id)}
                className={`relative px-3.5 py-3 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#1a242a] text-[#faf4e8]'
                    : sec.featured
                    ? 'bg-[#151e22] text-[#dfd4c1] hover:bg-[#192329]'
                    : 'text-[#afa799] hover:bg-[#151d22] hover:text-[#efe8da]'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 text-[10px] tabular-nums tracking-[0.14em]">
                  <span className={isSelected || sec.featured ? 'text-[#e3c688]' : 'text-[#8d8679]'}>
                    {sec.index}
                  </span>
                  <span className="truncate uppercase text-[#8d8679]">
                    {sec.featured ? 'Flagship' : sec.subtitle}
                  </span>
                </div>
                <div className="mt-0.5 font-display text-base font-medium tracking-wide whitespace-nowrap truncate">
                  {sec.label}
                </div>
                {isSelected && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c9aa6c]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Gallery Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <AnimatePresence mode="wait">
            {/* 1. SHORT FILMS & DOCUMENTARIES */}
            {activeSection === 'films' && (
              <motion.div
                key={selectedFilm ? `film-${selectedFilm.id}` : 'films-gallery'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {!selectedFilm ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                          <Film className="h-3.5 w-3.5" />
                          <span>Short Films & Documentaries · Sample Screening Gallery</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#d9d2c5]">
                          Cinematic youth shorts exploring grandparents’ workshops, daily traditions, morning student life, and contemporary craft.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {SHORT_FILMS.map((film) => (
                        <article
                          key={film.id}
                          className="group flex flex-col justify-between border border-white/12 bg-[#131b1f] transition-colors hover:border-[#c9aa6c]/60"
                        >
                          <div>
                            <div className="relative">
                              <ExhibitionMediaFrame
                                src={film.coverImage}
                                alt={film.title}
                                aspectClass="aspect-video"
                                imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                fallbackTitle={film.title}
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] tracking-[0.16em] text-[#f2ece0] uppercase">
                                <span>{film.themeCategory}</span>
                                <span className="tabular-nums">{film.duration}</span>
                              </div>
                            </div>

                            <div className="p-5">
                              <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[#c9aa6c] uppercase">
                                <span>{film.participatingCountries.join(' · ')}</span>
                                <span className="text-[#8d8679]">Sample Film</span>
                              </div>
                              <h3 className="mt-1.5 font-display text-xl font-medium text-[#f5efe3]">
                                {film.title}
                              </h3>
                              <p className="mt-1 text-[11px] text-[#a79f91]">
                                {film.creativeTeam}
                              </p>
                              <p className="mt-2.5 text-xs leading-relaxed text-[#cfc6b6]">
                                {film.shortDescription}
                              </p>
                            </div>
                          </div>

                          <div className="border-t border-white/10 px-5 py-3.5">
                            <button
                              type="button"
                              onClick={() => setSelectedFilm(film)}
                              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] text-[#e3c688] uppercase hover:text-[#f8ebd0]"
                            >
                              <Play className="h-3.5 w-3.5" />
                              Open Film Screening Player
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Screening Player Detail Page */
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedFilm(null)}
                        className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase hover:border-[#c9aa6c]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                        Back to Short Films
                      </button>

                      <span className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                        {selectedFilm.themeCategory} · Interactive Storyboard Screening
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-8">
                        <CinematicFilmPlayer film={selectedFilm} />
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between border border-white/12 bg-[#131b1f] p-5">
                        <div>
                          <div className="text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                            {selectedFilm.participatingCountries.join(' · ')}
                          </div>
                          <h3 className="mt-1.5 font-display text-2xl font-medium text-[#f5efe3]">
                            {selectedFilm.title}
                          </h3>
                          <p className="mt-2 text-xs text-[#a8a092]">
                            {selectedFilm.creativeTeam}
                          </p>
                          <p className="mt-3 text-xs leading-relaxed text-[#d9d2c5]">
                            {selectedFilm.shortDescription}
                          </p>

                          <div className="mt-4 border-t border-white/10 pt-3.5">
                            <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                              Exhibition Note
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#bcb4a5]">
                              {selectedFilm.directorNote}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 border-t border-white/10 pt-3.5">
                          <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                            Screening Chapters
                          </div>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#dfd8ca]">
                            {selectedFilm.chapters.map((ch) => (
                              <li key={ch.time} className="flex gap-2">
                                <span className="font-mono text-[10px] tabular-nums text-[#c9aa6c]">
                                  {ch.time}
                                </span>
                                <span className="truncate">{ch.title}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 2. DIGITAL STORYTELLING */}
            {activeSection === 'storytelling' && (
              <motion.div
                key={selectedStory ? `story-${selectedStory.id}` : 'stories-grid'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {!selectedStory ? (
                  <div className="space-y-5">
                    <div className="border-b border-white/10 pb-4">
                      <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                        Digital Storytelling · Interactive Narratives & Photo Essays
                      </div>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#d9d2c5]">
                        Explore photo essays, illustrated cultural narratives, interactive stories, and multimedia notebooks produced by youth creators.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {DIGITAL_STORIES.map((story) => (
                        <article
                          key={story.id}
                          className="group flex flex-col justify-between border border-white/12 bg-[#131b1f] transition-colors hover:border-[#c9aa6c]/60"
                        >
                          <div>
                            <ExhibitionMediaFrame
                              src={story.coverImage}
                              alt={story.title}
                              aspectClass="aspect-[16/10]"
                              imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              fallbackTitle={story.title}
                            />
                            <div className="p-5">
                              <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                                <span>{story.format}</span>
                                <span className="text-[#8d8679]">
                                  {story.slides.length} Plates · Sample
                                </span>
                              </div>
                              <h3 className="mt-1.5 font-display text-xl font-medium text-[#f5efe3]">
                                {story.title}
                              </h3>
                              <p className="mt-1 text-[11px] text-[#9b9384]">
                                {story.creatorInfo}
                              </p>
                              <p className="mt-2.5 text-xs leading-relaxed text-[#cfc6b6]">
                                {story.shortIntroduction}
                              </p>
                            </div>
                          </div>

                          <div className="border-t border-white/10 px-5 py-3.5 flex items-center justify-between">
                            <span className="text-[10px] tracking-[0.14em] text-[#8d8679] uppercase">
                              {story.participatingCountries.join(' · ')}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedStory(story);
                                setStorySlideIdx(0);
                                setStoryChoice(null);
                              }}
                              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#e3c688] uppercase hover:text-[#f8ebd0]"
                            >
                              Open Story Experience
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Expanded Interactive Digital Story Viewer */
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedStory(null);
                          setStorySlideIdx(0);
                          setStoryChoice(null);
                        }}
                        className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase hover:border-[#c9aa6c]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                        All Digital Stories
                      </button>

                      <span className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                        {selectedStory.format} · {selectedStory.participatingCountries.join(' · ')}
                      </span>
                    </div>

                    {(() => {
                      const slide =
                        selectedStory.slides[storySlideIdx] ??
                        selectedStory.slides[0];
                      return (
                        <div className="grid grid-cols-1 gap-6 border border-[#c9aa6c]/35 bg-[#131b1f] p-5 sm:p-6 lg:grid-cols-12">
                          <div className="lg:col-span-6 space-y-2.5">
                            <ExhibitionMediaFrame
                              src={selectedStory.coverImage}
                              alt={slide.heading}
                              aspectClass="aspect-[4/3]"
                              fallbackTitle={slide.heading}
                            />
                            <p className="font-display text-xs italic text-[#a8a092]">
                              {slide.plate} — {slide.visualCaption}
                            </p>
                          </div>

                          <div className="lg:col-span-6 flex flex-col justify-between">
                            <div>
                              <div className="text-[10px] tabular-nums tracking-[0.2em] text-[#c9aa6c] uppercase">
                                {slide.plate} of 0{selectedStory.slides.length} ·{' '}
                                {selectedStory.title}
                              </div>
                              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f5efe3]">
                                {slide.heading}
                              </h3>
                              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#dfd8ca]">
                                {slide.narrative}
                              </p>

                              {/* Interactive branch inside Interactive Cultural Story */}
                              {slide.choiceQuestion && slide.choiceOptions && (
                                <div className="mt-5 border border-white/12 bg-[#101619] p-4">
                                  <div className="text-[10px] tracking-[0.16em] text-[#d9bd82] uppercase">
                                    Interactive Story Choice
                                  </div>
                                  <p className="mt-1 text-xs text-[#cfc6b6]">
                                    {slide.choiceQuestion}
                                  </p>
                                  <div className="mt-3 space-y-2">
                                    {slide.choiceOptions.map((opt) => (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() => setStoryChoice(opt)}
                                        className={`w-full border px-3 py-2 text-left text-xs transition-colors ${
                                          storyChoice === opt
                                            ? 'border-[#c9aa6c] bg-[#1a2429] text-[#f5efe3]'
                                            : 'border-white/12 bg-[#12191d] text-[#bdb5a6] hover:border-white/30'
                                        }`}
                                      >
                                        {opt}
                                      </button>
                                    ))}
                                  </div>
                                  {storyChoice && (
                                    <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#e3d9c6]">
                                      {STORY_CHOICE_RESPONSES[storyChoice]}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                              <span className="text-[11px] text-[#9b9384]">
                                {selectedStory.creatorInfo}
                              </span>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={storySlideIdx === 0}
                                  onClick={() =>
                                    setStorySlideIdx((i) => Math.max(0, i - 1))
                                  }
                                  className="inline-flex items-center gap-1 border border-white/15 bg-[#12191d] px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#cfc6b6] uppercase disabled:opacity-35 hover:border-[#c9aa6c]"
                                >
                                  <ChevronLeft className="h-3.5 w-3.5" />
                                  Prev
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    storySlideIdx >= selectedStory.slides.length - 1
                                  }
                                  onClick={() =>
                                    setStorySlideIdx((i) =>
                                      Math.min(
                                        selectedStory.slides.length - 1,
                                        i + 1
                                      )
                                    )
                                  }
                                  className="inline-flex items-center gap-1 border border-[#c9aa6c]/55 bg-[#182227] px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#f2ece0] uppercase disabled:opacity-35 hover:border-[#c9aa6c]"
                                >
                                  Next
                                  <ChevronRight className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </motion.div>
            )}

            {/* 3. PODCASTS & AUDIO STORIES */}
            {activeSection === 'podcasts' && (
              <motion.div
                key="podcasts-archive"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                    <Headphones className="h-3.5 w-3.5" />
                    <span>Youth Audio Archive · Podcasts, Interviews & Oral Histories</span>
                  </div>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#d9d2c5]">
                    Select any episode below to listen to its interactive pentatonic audio preview and read synchronized transcript highlights.
                  </p>
                </div>

                {/* Active Audio Player */}
                <YouthAudioPlayer episode={selectedEpisode} />

                {/* Episode Cards Grid */}
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {AUDIO_STORIES.map((ep) => {
                    const isActive = ep.id === selectedEpisode.id;
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() => setSelectedEpisode(ep)}
                        className={`flex items-start gap-4 border p-4 text-left transition-colors ${
                          isActive
                            ? 'border-[#c9aa6c] bg-[#182228]'
                            : 'border-white/12 bg-[#131b1f] hover:border-[#c9aa6c]/55'
                        }`}
                      >
                        <div className="w-20 shrink-0">
                          <ExhibitionMediaFrame
                            src={ep.coverImage}
                            alt={ep.title}
                            aspectClass="aspect-square"
                            fallbackTitle={ep.title}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] text-[#c9aa6c] uppercase">
                            <span className="truncate">{ep.category}</span>
                            <span className="font-mono tabular-nums text-[#9b9384]">
                              {ep.durationLabel}
                            </span>
                          </div>
                          <h4 className="mt-1 font-display text-base sm:text-lg font-medium text-[#f5efe3] leading-snug">
                            {ep.title}
                          </h4>
                          <p className="mt-1 truncate text-[11px] text-[#a79f91]">
                            {ep.participants} · {ep.language}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-xs text-[#cfc6b6]">
                            {ep.shortDescription}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* 4. CULTURAL POSTERS & VISUAL ARTS */}
            {activeSection === 'visual-arts' && (
              <motion.div
                key={
                  selectedArtwork !== null
                    ? `artwork-${selectedArtwork.id}`
                    : 'visual-arts-wall'
                }
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {selectedArtwork === null ? (
                  <div className="space-y-5">
                    <div className="border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>Cultural Posters & Visual Arts · Exhibition Wall (Sample Works)</span>
                      </div>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#d9d2c5]">
                        Click any poster, reimagined pattern, illustration, or photograph to inspect the full plate and creative concept.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {VISUAL_ARTWORKS.map((art, idx) => (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() => setSelectedArtworkIdx(idx)}
                          className="group flex flex-col justify-between border border-white/12 bg-[#131b1f] text-left transition-colors hover:border-[#c9aa6c]/70"
                        >
                          <ExhibitionMediaFrame
                            src={art.image}
                            alt={art.title}
                            aspectClass="aspect-[4/3]"
                            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            fallbackTitle={art.title}
                          />
                          <div className="p-4">
                            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[#c9aa6c] uppercase">
                              <span className="truncate">{art.category}</span>
                              <span className="text-[#8d8679]">{art.country}</span>
                            </div>
                            <h3 className="mt-1.5 font-display text-lg font-medium text-[#f5efe3]">
                              {art.title}
                            </h3>
                            <p className="mt-1 text-[11px] text-[#9b9384]">
                              {art.creator}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Lightbox Artwork Inspection View */
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedArtworkIdx(null)}
                        className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase hover:border-[#c9aa6c]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                        Back to Visual Arts Wall
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedArtworkIdx((idx) =>
                              idx !== null
                                ? (idx - 1 + VISUAL_ARTWORKS.length) %
                                  VISUAL_ARTWORKS.length
                                : 0
                            )
                          }
                          className="inline-flex items-center gap-1 border border-white/15 bg-[#131a1f] px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#cfc6b6] uppercase hover:border-[#c9aa6c]"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          Previous
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedArtworkIdx((idx) =>
                              idx !== null
                                ? (idx + 1) % VISUAL_ARTWORKS.length
                                : 0
                            )
                          }
                          className="inline-flex items-center gap-1 border border-white/15 bg-[#131a1f] px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#cfc6b6] uppercase hover:border-[#c9aa6c]"
                        >
                          Next
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 border border-[#c9aa6c]/35 bg-[#131b1f] p-5 sm:p-6 lg:grid-cols-12 items-center">
                      <div className="lg:col-span-7">
                        <ExhibitionMediaFrame
                          src={selectedArtwork.image}
                          alt={selectedArtwork.title}
                          aspectClass="aspect-[4/3]"
                          imgClassName="h-full w-full object-contain bg-[#0c1014]"
                          fallbackTitle={selectedArtwork.title}
                        />
                      </div>

                      <div className="lg:col-span-5 space-y-4">
                        <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                          {selectedArtwork.category} · {selectedArtwork.country}
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#f5efe3]">
                          {selectedArtwork.title}
                        </h3>
                        <div className="space-y-1 border-t border-white/10 pt-3 text-xs text-[#b4ac9d]">
                          <div>Creator: {selectedArtwork.creator}</div>
                          <div>Medium: {selectedArtwork.medium}</div>
                        </div>
                        <div className="border-t border-white/10 pt-3">
                          <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                            Creative Concept
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#dfd8ca]">
                            {selectedArtwork.creativeConcept}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 5. COLLABORATIVE PROJECTS — FLAGSHIP TRILATERAL CO-CREATION */}
            {activeSection === 'collaborative' && (
              <motion.div
                key={
                  selectedCollab
                    ? `collab-${selectedCollab.id}`
                    : 'collaborative-showcase'
                }
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {!selectedCollab ? (
                  <div className="space-y-5">
                    <div className="border border-[#c9aa6c]/40 bg-[#141d22] p-5">
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#e3c688] uppercase">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Flagship Exhibition · Trilateral Mixed-Team Cooperation</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl font-medium text-[#f7f2e7]">
                        Jointly Created Across China, Japan & South Korea
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#d7d0c3]">
                        Every collaborative work here is co-authored equally by mixed teams of young architects, filmmakers, sound artists, and designers—demonstrating how shared listening transforms into tangible creative works.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                      {COLLABORATIVE_PROJECTS.map((proj) => (
                        <article
                          key={proj.id}
                          className="group flex flex-col justify-between border border-[#c9aa6c]/30 bg-[#131b1f] transition-colors hover:border-[#c9aa6c]"
                        >
                          <div>
                            <ExhibitionMediaFrame
                              src={proj.coverImage}
                              alt={proj.title}
                              aspectClass="aspect-[16/10]"
                              imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              fallbackTitle={proj.title}
                            />
                            <div className="p-5">
                              <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                                <span className="tabular-nums">{proj.index}</span>
                                <span className="text-[#8d8679]">Sample Co-Creation</span>
                              </div>
                              <h4 className="mt-1.5 font-display text-xl font-medium text-[#f5efe3]">
                                {proj.title}
                              </h4>
                              <p className="mt-1 text-xs text-[#d9bd82]">
                                {proj.subtitle}
                              </p>
                              <p className="mt-2.5 text-xs leading-relaxed text-[#cfc6b6]">
                                {proj.background}
                              </p>

                              <div className="mt-4 space-y-1 border-t border-white/10 pt-3">
                                <div className="text-[10px] tracking-[0.16em] text-[#8d8679] uppercase">
                                  Trilateral Team
                                </div>
                                {proj.teamMembers.map((m) => (
                                  <div
                                    key={m.name}
                                    className="flex items-center justify-between text-[11px] text-[#dcd5c7]"
                                  >
                                    <span>{m.name}</span>
                                    <span className="text-[10px] text-[#c9aa6c]">
                                      {m.country}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="border-t border-white/10 px-5 py-3.5">
                            <button
                              type="button"
                              onClick={() => setSelectedCollab(proj)}
                              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.15em] text-[#e3c688] uppercase hover:text-[#f8ebd0]"
                            >
                              Explore Process & Final Output
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Detailed Collaborative Project Case Study */
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCollab(null)}
                        className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase hover:border-[#c9aa6c]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                        All Collaborative Projects
                      </button>

                      <span className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                        {selectedCollab.index} · {selectedCollab.participatingCountries.join(' · ')}
                      </span>
                    </div>

                    <div className="border border-[#c9aa6c]/40 bg-[#131b1f] p-5 sm:p-7 space-y-6">
                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
                        <div className="lg:col-span-6">
                          <ExhibitionMediaFrame
                            src={selectedCollab.coverImage}
                            alt={selectedCollab.title}
                            aspectClass="aspect-video"
                            fallbackTitle={selectedCollab.title}
                          />
                        </div>

                        <div className="lg:col-span-6 space-y-3">
                          <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                            <Users className="h-3.5 w-3.5" />
                            <span>Trilateral Team · Sample Project Documentation</span>
                          </div>
                          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#f7f2e7]">
                            {selectedCollab.title}
                          </h3>
                          <p className="text-xs text-[#d9bd82]">
                            {selectedCollab.subtitle}
                          </p>
                          <p className="text-sm leading-relaxed text-[#d9d2c5]">
                            {selectedCollab.background}
                          </p>

                          <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-3">
                            {selectedCollab.teamMembers.map((member) => (
                              <div
                                key={member.name}
                                className="border border-white/10 bg-[#101619] p-3"
                              >
                                <div className="text-[10px] tracking-[0.15em] text-[#c9aa6c] uppercase">
                                  {member.country}
                                </div>
                                <div className="mt-1 text-xs font-medium text-[#f2ece0]">
                                  {member.name}
                                </div>
                                <div className="mt-0.5 text-[10px] leading-snug text-[#9b9384]">
                                  {member.role}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-5 lg:grid-cols-12">
                        <div className="lg:col-span-6 border border-white/10 bg-[#101619] p-5">
                          <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                            Creative Process
                          </div>
                          <ul className="mt-3 space-y-3 text-xs leading-relaxed text-[#dfd8ca]">
                            {selectedCollab.creativeProcess.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="tabular-nums text-[#c9aa6c]">
                                  0{idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-6 border border-white/10 bg-[#101619] p-5">
                          <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                            Final Output
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#efe8da]">
                            {selectedCollab.finalOutput}
                          </p>
                          <ul className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs text-[#c9c2b4]">
                            {selectedCollab.outputHighlights.map((hl, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-[#c9aa6c]">·</span>
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-5">
                        <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                          Project Reflection
                        </div>
                        <p className="mt-2 font-display text-lg sm:text-xl italic leading-relaxed text-[#f2ece0]">
                          “{selectedCollab.projectReflection}”
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </div>
  );
}
