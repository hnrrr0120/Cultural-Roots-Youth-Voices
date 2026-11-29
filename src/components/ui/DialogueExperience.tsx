import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  Layers,
  MessageSquare,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CONVERSATION_THEMES,
  ROUNDTABLE_EVENTS,
  ROUNDTABLE_INTRO,
  STEREOTYPE_QUESTIONS,
  YOUTH_VOICES,
  type ConversationPerspective,
  type ConversationThemeId,
  type ForumCountry,
  type RoundtableEvent,
  type YouthVoiceCard,
} from '../../data/dialogueForum';

type DialogueSectionId =
  | 'youth-voices'
  | 'conversations'
  | 'stereotypes'
  | 'roundtable';

interface DialogueExperienceProps {
  isMinimized: boolean;
  onToggleMinimize: () => void;
  onReturnCourtyard: () => void;
}

const DIALOGUE_SECTIONS: Array<{
  id: DialogueSectionId;
  index: string;
  label: string;
  subtitle: string;
}> = [
  {
    id: 'youth-voices',
    index: '01',
    label: 'Youth Voices',
    subtitle: 'Wall of Perspectives',
  },
  {
    id: 'conversations',
    index: '02',
    label: 'Conversations',
    subtitle: '5 Cross-Cultural Themes',
  },
  {
    id: 'stereotypes',
    index: '03',
    label: 'Break Stereotypes',
    subtitle: 'Reflect & Unlearn',
  },
  {
    id: 'roundtable',
    index: '04',
    label: 'Youth Roundtable',
    subtitle: 'Trilateral Forum',
  },
];

const COUNTRY_TABS: Array<{ id: 'ALL' | ForumCountry; label: string }> = [
  { id: 'ALL', label: 'All Countries' },
  { id: 'CHINA', label: 'China · 中国' },
  { id: 'JAPAN', label: 'Japan · 日本' },
  { id: 'SOUTH KOREA', label: 'South Korea · 대한민국' },
];

export function DialogueExperience({
  isMinimized,
  onToggleMinimize,
  onReturnCourtyard,
}: DialogueExperienceProps) {
  const [activeSection, setActiveSection] =
    useState<DialogueSectionId>('youth-voices');

  // Section 1: Youth Voices state
  const [voiceFilter, setVoiceFilter] = useState<'ALL' | ForumCountry>('ALL');
  const [selectedVoice, setSelectedVoice] = useState<YouthVoiceCard | null>(null);

  // Section 2: Cross-Cultural Conversations state
  const [selectedThemeId, setSelectedThemeId] =
    useState<ConversationThemeId | null>(null);
  const [sessionOpinions, setSessionOpinions] = useState<
    Record<string, ConversationPerspective[]>
  >({});
  const [opinionCountry, setOpinionCountry] = useState<ForumCountry | 'VISITOR'>(
    'VISITOR'
  );
  const [opinionAuthor, setOpinionAuthor] = useState('');
  const [opinionText, setOpinionText] = useState('');
  const [reflectionNotes, setReflectionNotes] = useState<Record<string, string>>({});

  // Section 3: Break the Stereotypes state
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({
    'st-misunderstand': true,
  });
  const [stereotypeDrafts, setStereotypeDrafts] = useState<Record<string, string>>(
    {}
  );
  const [stereotypeEntries, setStereotypeEntries] = useState<
    Record<string, string[]>
  >({});

  // Section 4: Youth Roundtable state
  const [selectedEvent, setSelectedEvent] = useState<RoundtableEvent | null>(null);

  const handleSwitchSection = (sec: DialogueSectionId) => {
    setActiveSection(sec);
    setSelectedVoice(null);
    setSelectedThemeId(null);
    setSelectedEvent(null);
  };

  const activeTheme = selectedThemeId
    ? CONVERSATION_THEMES.find((t) => t.id === selectedThemeId) ?? null
    : null;

  const filteredVoices =
    voiceFilter === 'ALL'
      ? YOUTH_VOICES
      : YOUTH_VOICES.filter((v) => v.country === voiceFilter);

  const handleSubmitOpinion = (themeId: ConversationThemeId) => {
    const trimmed = opinionText.trim();
    if (!trimmed) return;
    const countryLabel: ForumCountry =
      opinionCountry === 'VISITOR' ? 'CHINA' : opinionCountry;
    const displayOrigin =
      opinionCountry === 'VISITOR' ? 'International Visitor' : opinionCountry;
    const cleanName = opinionAuthor.trim() || 'Anonymous Participant';

    const entry: ConversationPerspective = {
      id: `user-${Date.now()}`,
      country: countryLabel,
      participant: `${cleanName} · ${displayOrigin} (Your Session Contribution)`,
      statement: trimmed,
      isSample: false,
    };

    setSessionOpinions((prev) => ({
      ...prev,
      [themeId]: [entry, ...(prev[themeId] ?? [])],
    }));
    setOpinionText('');
    setOpinionAuthor('');
  };

  const handleAddStereotypeNote = (cardId: string) => {
    const text = (stereotypeDrafts[cardId] ?? '').trim();
    if (!text) return;
    setStereotypeEntries((prev) => ({
      ...prev,
      [cardId]: [text, ...(prev[cardId] ?? [])],
    }));
    setStereotypeDrafts((prev) => ({ ...prev, [cardId]: '' }));
  };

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
              02 · Dialogue
            </span>
            <span className="font-display text-sm tracking-wide text-[#f2ece0]">
              Rethinking Traditions — Lakeside Forum Pavilion
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleMinimize}
            className="inline-flex items-center gap-1.5 border border-[#c9aa6c]/55 bg-[#182126] px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#efe8da] uppercase hover:border-[#c9aa6c] transition-colors whitespace-nowrap shrink-0"
          >
            <Layers className="h-3.5 w-3.5 text-[#d9bd82]" />
            Open Dialogue Forum
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-24 bottom-6 z-20 flex items-center justify-center px-4 sm:px-8">
      <motion.section
        aria-label="Dialogue — Rethinking Traditions"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto flex max-h-full w-full max-w-[1160px] flex-col overflow-hidden border border-[#c9aa6c]/40 bg-[#0f1518]/96 shadow-[0_28px_84px_rgba(0,0,0,0.82)]"
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c9aa6c]/75 to-transparent" />

        {/* Forum Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-[#c9aa6c] uppercase">
              02 · DIALOGUE — RETHINKING TRADITIONS
            </p>
            <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-medium tracking-[0.06em] text-[#f5efe3]">
              Trilateral Youth Discussion Forum
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleMinimize}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-[#151d22] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#cfc6b6] uppercase transition-colors hover:border-[#c9aa6c]/60 hover:text-[#f5efe3] whitespace-nowrap shrink-0"
            >
              <Eye className="h-3.5 w-3.5 text-[#d9bd82]" />
              View 3D Pavilion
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

        {/* Four Functional Section Tabs */}
        <div className="grid grid-cols-2 border-b border-white/10 bg-[#12181d] sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {DIALOGUE_SECTIONS.map((sec) => {
            const isSelected = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSwitchSection(sec.id)}
                className={`relative px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#1a2329] text-[#faf4e8]'
                    : 'text-[#afa799] hover:bg-[#151d22] hover:text-[#efe8da]'
                }`}
              >
                <div className="flex items-center gap-2 text-[10px] tabular-nums tracking-[0.16em]">
                  <span className={isSelected ? 'text-[#e3c688]' : 'text-[#8d8679]'}>
                    {sec.index}
                  </span>
                  <span className="uppercase text-[#8d8679]">{sec.subtitle}</span>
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

        {/* Scrollable Workspace Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <AnimatePresence mode="wait">
            {/* 1. YOUTH VOICES — WALL OF PERSPECTIVES */}
            {activeSection === 'youth-voices' && (
              <motion.div
                key={selectedVoice ? `voice-${selectedVoice.id}` : 'voices-grid'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {!selectedVoice ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
                      <div className="max-w-2xl">
                        <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                          Youth Voices · Interactive Exhibition Wall (Sample Contributions)
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#d9d2c5]">
                          Equal perspectives from young participants across China, Japan, and South Korea reflecting on heritage, daily life, and cross-border friendship.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {COUNTRY_TABS.map((tab) => {
                          const active = voiceFilter === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setVoiceFilter(tab.id)}
                              className={`border px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                                active
                                  ? 'border-[#c9aa6c] bg-[#1b252b] text-[#f7f2e7]'
                                  : 'border-white/12 bg-[#12191d] text-[#a79f91] hover:border-white/30'
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {filteredVoices.map((voice) => (
                        <article
                          key={voice.id}
                          className="flex flex-col justify-between border border-white/12 bg-[#131b1f] p-5 transition-colors hover:border-[#c9aa6c]/55"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                              <span>
                                {voice.country} · {voice.nativeCountry}
                              </span>
                              <span className="text-[#8d8679]">Sample Entry</span>
                            </div>

                            <h3 className="mt-2.5 font-display text-lg font-medium text-[#f5efe3]">
                              {voice.topic}
                            </h3>

                            <p className="mt-2.5 text-sm leading-relaxed text-[#d7d0c3]">
                              “{voice.shortStatement}”
                            </p>
                          </div>

                          <div className="mt-5 border-t border-white/10 pt-3.5">
                            <div className="text-[11px] text-[#9b9384]">
                              {voice.authorLabel}
                            </div>
                            <button
                              type="button"
                              onClick={() => setSelectedVoice(voice)}
                              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#e3c688] uppercase transition-colors hover:text-[#f8ebd0]"
                            >
                              Read Full Reflection
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Detailed Youth Voice Reflection View */
                  <div className="mx-auto max-w-3xl space-y-5">
                    <button
                      type="button"
                      onClick={() => setSelectedVoice(null)}
                      className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase transition-colors hover:border-[#c9aa6c]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                      Back to Youth Voices Wall
                    </button>

                    <div className="border border-[#c9aa6c]/35 bg-[#131b1f] p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                        <span>
                          {selectedVoice.country} · {selectedVoice.city} · {selectedVoice.nativeCountry}
                        </span>
                        <span className="text-[#9b9384]">Sample Youth Contribution</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f7f2e7]">
                        {selectedVoice.topic}
                      </h3>

                      <p className="mt-2 text-xs text-[#a8a092]">
                        {selectedVoice.authorLabel}
                      </p>

                      <div className="mt-5 space-y-4 border-t border-white/10 pt-5 text-sm sm:text-base leading-relaxed text-[#dfd8ca]">
                        {selectedVoice.fullReflection.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>

                      <div className="mt-6 border border-white/10 bg-[#101619] p-4">
                        <div className="text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                          Reflection Prompt for Visitors
                        </div>
                        <p className="mt-1.5 font-display text-lg text-[#f2ece0]">
                          {selectedVoice.questionForVisitors}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 2. CROSS-CULTURAL CONVERSATIONS — 5 INTERACTIVE THEMES */}
            {activeSection === 'conversations' && (
              <motion.div
                key={activeTheme ? `theme-${activeTheme.id}` : 'themes-list'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {!activeTheme ? (
                  <div className="space-y-5">
                    <div className="border-b border-white/10 pb-4">
                      <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                        Cross-Cultural Conversations · 5 Discussion Themes
                      </div>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#d9d2c5]">
                        Select any theme to explore perspectives across China, Japan, and South Korea and contribute your own thoughts in this session demonstration.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {CONVERSATION_THEMES.map((theme) => {
                        const userCount = (sessionOpinions[theme.id] ?? []).length;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            onClick={() => setSelectedThemeId(theme.id)}
                            className="group flex flex-col justify-between border border-white/12 bg-[#131b1f] p-5 text-left transition-colors hover:border-[#c9aa6c]/70 hover:bg-[#172025]"
                          >
                            <div>
                              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                                <span className="tabular-nums">Theme {theme.index}</span>
                                <span className="text-[#8d8679]">
                                  {theme.samplePerspectives.length + userCount} Voices
                                </span>
                              </div>
                              <h3 className="mt-2 font-display text-xl font-medium text-[#f5efe3]">
                                {theme.title}
                              </h3>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#b4ac9d]">
                                {theme.subtitle}
                              </p>
                              <p className="mt-3 text-xs italic leading-relaxed text-[#dfd8ca]">
                                “{theme.mainQuestion}”
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-medium tracking-[0.14em] text-[#e3c688] uppercase">
                              <span>Enter Discussion</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* Dedicated Theme Discussion Page */
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedThemeId(null)}
                        className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase transition-colors hover:border-[#c9aa6c]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                        All Discussion Themes
                      </button>

                      <span className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                        Theme {activeTheme.index} · Front-End Demonstration Forum
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      {/* Left Column: Introduction, Main Question, Follow-ups, Guided Reflection */}
                      <div className="lg:col-span-6 space-y-4">
                        <div className="border border-[#c9aa6c]/35 bg-[#131b1f] p-5">
                          <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                            Discussion Introduction
                          </div>
                          <h3 className="mt-1 font-display text-2xl font-medium text-[#f7f2e7]">
                            {activeTheme.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#d9d2c5]">
                            {activeTheme.introduction}
                          </p>
                        </div>

                        <div className="border border-white/12 bg-[#131b1f] p-5">
                          <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                            Main Discussion Question
                          </div>
                          <p className="mt-2 font-display text-xl leading-snug text-[#f5efe3]">
                            {activeTheme.mainQuestion}
                          </p>

                          <div className="mt-4 border-t border-white/10 pt-3.5">
                            <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                              Suggested Follow-Up Questions
                            </div>
                            <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#cfc6b6]">
                              {activeTheme.followUpQuestions.map((q, i) => (
                                <li key={i} className="flex items-start gap-2.5">
                                  <span className="tabular-nums text-[#c9aa6c]">
                                    0{i + 1}
                                  </span>
                                  <span>{q}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Personal Reflection Scratchpad */}
                        <div className="border border-white/12 bg-[#12181c] p-5">
                          <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                            Personal Reflection Space
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#c9c2b4]">
                            {activeTheme.reflectionPrompt}
                          </p>
                          <textarea
                            rows={3}
                            value={reflectionNotes[activeTheme.id] ?? ''}
                            onChange={(e) =>
                              setReflectionNotes((prev) => ({
                                ...prev,
                                [activeTheme.id]: e.target.value,
                              }))
                            }
                            placeholder="Jot down your private reflection here during this session..."
                            className="mt-3 w-full border border-white/15 bg-[#0c1114] px-3 py-2 text-xs text-[#f2ece0] placeholder:text-[#6f6a60] focus:border-[#c9aa6c] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Right Column: Perspectives + Share Your Opinion */}
                      <div className="lg:col-span-6 space-y-4">
                        {/* Share Your Opinion Form */}
                        <div className="border border-[#c9aa6c]/40 bg-[#141c21] p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#e3c688] uppercase">
                              <MessageSquare className="h-3.5 w-3.5" />
                              Share Your Opinion
                            </span>
                            <span className="text-[10px] text-[#8d8679]">
                              Session Demo Only
                            </span>
                          </div>

                          <p className="mt-1.5 text-[11px] leading-relaxed text-[#9b9384]">
                            Front-end interactive demonstration: your response appears immediately below for this browser session and is not saved to a remote server.
                          </p>

                          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <select
                              aria-label="Select your country or background"
                              value={opinionCountry}
                              onChange={(e) =>
                                setOpinionCountry(
                                  e.target.value as ForumCountry | 'VISITOR'
                                )
                              }
                              className="border border-white/15 bg-[#0d1216] px-3 py-2 text-xs text-[#efe8da] focus:border-[#c9aa6c] focus:outline-none"
                            >
                              <option value="VISITOR">International / Visitor</option>
                              <option value="CHINA">China · 中国</option>
                              <option value="JAPAN">Japan · 日本</option>
                              <option value="SOUTH KOREA">South Korea · 대한민국</option>
                            </select>

                            <input
                              type="text"
                              value={opinionAuthor}
                              onChange={(e) => setOpinionAuthor(e.target.value)}
                              placeholder="Your name or leave blank for Anonymous"
                              className="border border-white/15 bg-[#0d1216] px-3 py-2 text-xs text-[#efe8da] placeholder:text-[#6f6a60] focus:border-[#c9aa6c] focus:outline-none"
                            />
                          </div>

                          <textarea
                            rows={3}
                            value={opinionText}
                            onChange={(e) => setOpinionText(e.target.value)}
                            placeholder="Share your perspective on this theme..."
                            className="mt-2.5 w-full border border-white/15 bg-[#0d1216] px-3 py-2 text-xs text-[#efe8da] placeholder:text-[#6f6a60] focus:border-[#c9aa6c] focus:outline-none"
                          />

                          <button
                            type="button"
                            onClick={() => handleSubmitOpinion(activeTheme.id)}
                            disabled={!opinionText.trim()}
                            className="mt-2.5 inline-flex items-center gap-2 border border-[#c9aa6c] bg-[#1a242a] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#f5efe3] uppercase transition-colors hover:bg-[#233139] disabled:opacity-40"
                          >
                            <Send className="h-3.5 w-3.5 text-[#d9bd82]" />
                            Post to Discussion
                          </button>
                        </div>

                        {/* Combined Session Submissions + Sample Perspectives */}
                        <div className="space-y-3">
                          <div className="text-[10px] tracking-[0.2em] text-[#9b9384] uppercase">
                            Different Perspectives
                          </div>

                          {[
                            ...(sessionOpinions[activeTheme.id] ?? []),
                            ...activeTheme.samplePerspectives,
                          ].map((item) => (
                            <div
                              key={item.id}
                              className={`border p-4 ${
                                item.isSample
                                  ? 'border-white/12 bg-[#131b1f]'
                                  : 'border-[#c9aa6c]/60 bg-[#182328]'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase">
                                <span className="text-[#d9bd82]">
                                  {item.participant}
                                </span>
                                <span className="text-[#8d8679]">
                                  {item.isSample
                                    ? 'Sample Response'
                                    : 'Submitted This Session'}
                                </span>
                              </div>
                              <p className="mt-2 text-sm leading-relaxed text-[#e3dcd0]">
                                {item.statement}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 3. BREAK THE STEREOTYPES — INTERACTIVE CARDS & REVEAL PANELS */}
            {activeSection === 'stereotypes' && (
              <motion.div
                key="stereotypes-panel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="border-b border-white/10 pb-4">
                  <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                    Break the Stereotypes · Interactive Reflection & Reveal Cards
                  </div>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#d9d2c5]">
                    Explore candid questions designed to encourage empathy and direct communication. Reveal sample youth responses from all three countries or add your own reflection for this session.
                  </p>
                </div>

                <div className="space-y-4">
                  {STEREOTYPE_QUESTIONS.map((card) => {
                    const isRevealed = Boolean(revealedCards[card.id]);
                    const customList = stereotypeEntries[card.id] ?? [];

                    return (
                      <div
                        key={card.id}
                        className="border border-white/12 bg-[#131b1f] p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="max-w-2xl">
                            <div className="text-[10px] tabular-nums tracking-[0.2em] text-[#c9aa6c] uppercase">
                              Question {card.index}
                            </div>
                            <h3 className="mt-1 font-display text-xl sm:text-2xl font-medium text-[#f5efe3]">
                              {card.question}
                            </h3>
                            <p className="mt-1 text-xs text-[#9b9384]">
                              {card.contextNote}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setRevealedCards((prev) => ({
                                ...prev,
                                [card.id]: !prev[card.id],
                              }))
                            }
                            className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                              isRevealed
                                ? 'border-[#c9aa6c] bg-[#1a2429] text-[#f5efe3]'
                                : 'border-white/20 bg-[#151d22] text-[#d9bd82] hover:border-[#c9aa6c]'
                            }`}
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            {isRevealed ? 'Hide Perspectives' : 'Reveal Sample Perspectives'}
                          </button>
                        </div>

                        <AnimatePresence>
                          {isRevealed && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 md:grid-cols-3">
                                {card.sampleReflections.map((refItem) => (
                                  <div
                                    key={refItem.country}
                                    className="border border-white/10 bg-[#10161a] p-4"
                                  >
                                    <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase">
                                      <span className="text-[#d9bd82]">
                                        {refItem.country}
                                      </span>
                                      <span className="text-[#7c766c]">Sample</span>
                                    </div>
                                    <p className="mt-2 text-xs leading-relaxed text-[#dcd5c7]">
                                      {refItem.perspective}
                                    </p>
                                    <div className="mt-2.5 text-[10px] text-[#8d8679]">
                                      {refItem.speaker}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Visitor Session Reflection Input */}
                              <div className="mt-4 border border-white/10 bg-[#0f1418] p-4">
                                <div className="text-[10px] tracking-[0.16em] text-[#c9aa6c] uppercase">
                                  Add Your Reflection (Session Demonstration)
                                </div>
                                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                                  <input
                                    type="text"
                                    value={stereotypeDrafts[card.id] ?? ''}
                                    onChange={(e) =>
                                      setStereotypeDrafts((prev) => ({
                                        ...prev,
                                        [card.id]: e.target.value,
                                      }))
                                    }
                                    placeholder="Share one thought or experience..."
                                    className="flex-1 border border-white/15 bg-[#0a0e11] px-3 py-2 text-xs text-[#f2ece0] placeholder:text-[#6f6a60] focus:border-[#c9aa6c] focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleAddStereotypeNote(card.id)}
                                    className="border border-[#c9aa6c]/70 bg-[#182227] px-4 py-2 text-[10px] font-medium tracking-[0.15em] text-[#f5efe3] uppercase hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
                                  >
                                    Add Reflection
                                  </button>
                                </div>

                                {customList.length > 0 && (
                                  <div className="mt-3 space-y-2">
                                    {customList.map((txt, idx) => (
                                      <div
                                        key={idx}
                                        className="border border-[#c9aa6c]/45 bg-[#162025] px-3 py-2 text-xs text-[#efe8da]"
                                      >
                                        <span className="mr-2 text-[10px] tracking-[0.14em] text-[#d9bd82] uppercase">
                                          Your Session Note:
                                        </span>
                                        {txt}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* 4. YOUTH ROUNDTABLE — VIRTUAL FORUM & EVENT PAGES */}
            {activeSection === 'roundtable' && (
              <motion.div
                key={selectedEvent ? `event-${selectedEvent.id}` : 'roundtable-list'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {!selectedEvent ? (
                  <div className="space-y-5">
                    <div className="border border-[#c9aa6c]/30 bg-[#131b1f] p-5">
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#c9aa6c] uppercase">
                        <Users className="h-3.5 w-3.5" />
                        <span>{ROUNDTABLE_INTRO.eyebrow}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl font-medium text-[#f5efe3]">
                        {ROUNDTABLE_INTRO.title}
                      </h3>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#d7d0c3]">
                        {ROUNDTABLE_INTRO.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                      {ROUNDTABLE_EVENTS.map((ev) => (
                        <article
                          key={ev.id}
                          className="flex flex-col justify-between border border-white/12 bg-[#131b1f] p-5 transition-colors hover:border-[#c9aa6c]/60"
                        >
                          <div>
                            <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                              <span className="tabular-nums">{ev.index}</span>
                              <span className="text-[#8d8679]">Sample Archive</span>
                            </div>
                            <h4 className="mt-2 font-display text-xl font-medium text-[#f5efe3]">
                              {ev.title}
                            </h4>
                            <p className="mt-1 text-[11px] text-[#d9bd82]">
                              {ev.topic}
                            </p>
                            <p className="mt-2.5 text-xs leading-relaxed text-[#c9c2b4]">
                              {ev.shortSummary}
                            </p>
                            <div className="mt-3 text-[10px] tracking-[0.16em] text-[#9b9384] uppercase">
                              Participants: {ev.participatingCountries.join(' · ')}
                            </div>
                          </div>

                          <div className="mt-5 border-t border-white/10 pt-3">
                            <button
                              type="button"
                              onClick={() => setSelectedEvent(ev)}
                              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#e3c688] uppercase hover:text-[#f8ebd0]"
                            >
                              Open Session Summary & Outcomes
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Detailed Roundtable Event Page */
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(null)}
                        className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase transition-colors hover:border-[#c9aa6c]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                        All Roundtable Sessions
                      </button>

                      <span className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                        {selectedEvent.dateLabel}
                      </span>
                    </div>

                    <div className="border border-[#c9aa6c]/35 bg-[#131b1f] p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                        <span>
                          {selectedEvent.index} · {selectedEvent.format}
                        </span>
                        <span>
                          {selectedEvent.participatingCountries.join(' · ')}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f7f2e7]">
                        {selectedEvent.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#d9bd82]">
                        Topic: {selectedEvent.topic}
                      </p>

                      <div className="mt-5 grid grid-cols-1 gap-6 border-t border-white/10 pt-5 lg:grid-cols-12">
                        <div className="lg:col-span-7 space-y-3 text-sm leading-relaxed text-[#dcd5c7]">
                          <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                            Meeting Summary
                          </div>
                          {selectedEvent.fullSummary.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>

                        <div className="lg:col-span-5 border border-white/10 bg-[#101619] p-4">
                          <div className="text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
                            Key Discussion Outcomes
                          </div>
                          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#dfd8ca]">
                            {selectedEvent.keyOutcomes.map((outcome, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="tabular-nums text-[#c9aa6c]">
                                  0{idx + 1}
                                </span>
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                          Equal Participant Takeaways (Sample Voices)
                        </div>
                        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                          {selectedEvent.participantTakeaways.map((tk) => (
                            <div
                              key={tk.country}
                              className="border border-white/10 bg-[#10161a] p-4"
                            >
                              <div className="text-[10px] tracking-[0.16em] text-[#d9bd82] uppercase">
                                {tk.country} · {tk.participant}
                              </div>
                              <p className="mt-2 text-xs italic leading-relaxed text-[#d9d2c5]">
                                “{tk.quote}”
                              </p>
                            </div>
                          ))}
                        </div>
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
