import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  RotateCcw,
} from 'lucide-react';
import {
  BOOTH_GARMENT_LABEL,
  DISCOVER_COUNTRIES,
  DISCOVER_THEMES,
  getCountryDetailSections,
  getCountryImageSlots,
  type CountryId,
  type DiscoverThemeId,
} from '../../data/discoverExhibition';

interface DiscoverExhibitionProps {
  selectedThemeId: DiscoverThemeId | null;
  selectedCountryId: CountryId | null;
  hoveredCountryId: CountryId | null;
  isMinimized: boolean;
  onSelectTheme: (themeId: DiscoverThemeId | null) => void;
  onSelectCountry: (countryId: CountryId | null) => void;
  onHoverCountry: (countryId: CountryId | null) => void;
  onToggleMinimize: () => void;
  onReturnCourtyard: () => void;
}

export function DiscoverExhibition({
  selectedThemeId,
  selectedCountryId,
  hoveredCountryId,
  onSelectTheme,
  onSelectCountry,
  onHoverCountry,
  onReturnCourtyard,
}: DiscoverExhibitionProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const activeThemeIdx = selectedThemeId
    ? DISCOVER_THEMES.findIndex((t) => t.id === selectedThemeId)
    : -1;
  const activeTheme = activeThemeIdx >= 0 ? DISCOVER_THEMES[activeThemeIdx] : null;
  const activeCountry = selectedCountryId
    ? DISCOVER_COUNTRIES.find((c) => c.id === selectedCountryId) ?? null
    : null;

  const handleSelectCountry = (countryId: CountryId | null) => {
    setActiveImageIdx(0);
    onSelectCountry(countryId);
  };

  const handleCycleTheme = (delta: number) => {
    const baseIdx = activeThemeIdx >= 0 ? activeThemeIdx : 0;
    const nextIdx =
      (baseIdx + delta + DISCOVER_THEMES.length) % DISCOVER_THEMES.length;
    onSelectTheme(DISCOVER_THEMES[nextIdx].id);
  };

  // STATE B: DETAILED CULTURAL PAGE FOR {COUNTRY} × {THEME}
  if (activeCountry && activeTheme) {
    const images = getCountryImageSlots(activeCountry, activeTheme);
    const sections = getCountryDetailSections(activeCountry, activeTheme);
    const currentImage = images[activeImageIdx] ?? images[0];

    return (
      <div className="pointer-events-none fixed inset-x-0 top-24 bottom-6 z-20 flex items-center justify-center px-4 sm:px-8">
        <motion.section
          key={`detail-${activeCountry.id}-${activeTheme.id}`}
          aria-label={`${activeCountry.name} Cultural Detail`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex max-h-full w-full max-w-[1140px] flex-col overflow-hidden border border-[#c9aa6c]/40 bg-[#0f1518]/96 shadow-[0_28px_84px_rgba(0,0,0,0.82)]"
        >
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c9aa6c]/75 to-transparent" />

          {/* Detail Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleSelectCountry(null)}
                className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#f2ece0] uppercase transition-colors hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
                Exhibition Hall
              </button>
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#c9aa6c] uppercase">
                  Theme {activeTheme.index} · {activeTheme.title}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[0.08em] text-[#f5efe3]">
                  {activeCountry.name}{' '}
                  <span className="ml-1.5 text-base text-[#d9bd82]">
                    {activeCountry.nativeLabel}
                  </span>
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {DISCOVER_COUNTRIES.map((country) => {
                const isCurrent = country.id === activeCountry.id;
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => handleSelectCountry(country.id)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'border-[#c9aa6c] bg-[#1a2429] text-[#f7f2e7]'
                        : 'border-white/12 bg-[#12191d] text-[#a69e90] hover:border-white/30 hover:text-[#efe8da]'
                    }`}
                  >
                    <span className="font-display text-xs text-[#d9bd82]">
                      {country.sealChar}
                    </span>
                    {country.name}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={onReturnCourtyard}
                className="inline-flex items-center gap-1.5 border border-[#c9aa6c]/40 bg-[#182126] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#efe8da] uppercase transition-colors hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
              >
                <Compass className="h-3.5 w-3.5 text-[#d9bd82]" />
                Courtyard
              </button>
            </div>
          </div>

          {/* Detail Body: Representative Visuals + Three Curatorial Content Sections */}
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Left Column: Representative Visuals */}
              <div className="lg:col-span-5 flex flex-col justify-between border border-[#c9aa6c]/30 bg-[#131a1e] p-4">
                <div>
                  <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                    <span>Representative Visuals</span>
                    <span className="tabular-nums">{currentImage.plate}</span>
                  </div>

                  {/* Archival Gallery Plate */}
                  <div
                    className="relative mt-3 flex aspect-[4/3] w-full flex-col items-center justify-center border border-[#c9aa6c]/25 p-6 text-center"
                    style={{ backgroundColor: activeCountry.panelTone }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="h-20 w-20 text-[#d9bd82]/85"
                      fill="none"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                      <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" />
                      <path
                        d="M28 74 Q48 44 62 66 T94 58"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                      <text
                        x="60"
                        y="67"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="24"
                        fontFamily="serif"
                      >
                        {activeCountry.sealChar}
                      </text>
                    </svg>

                    <p className="mt-4 font-display text-lg tracking-[0.06em] text-[#f5efe3]">
                      {currentImage.title}
                    </p>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#b8b0a0]">
                      {currentImage.captionPlaceholder}
                    </p>
                    <span className="mt-3 text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
                      {currentImage.aspectHint} · Archival Visual Slot
                    </span>
                  </div>
                </div>

                {/* Plate Switcher */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {images.map((img, idx) => {
                    const selected = idx === activeImageIdx;
                    return (
                      <button
                        key={img.plate}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`border px-2.5 py-2 text-left transition-colors ${
                          selected
                            ? 'border-[#c9aa6c] bg-[#1a2429] text-[#f5efe3]'
                            : 'border-white/10 bg-[#101619] text-[#9b9384] hover:border-white/25'
                        }`}
                      >
                        <div className="text-[9px] tabular-nums tracking-[0.16em] text-[#c9aa6c]">
                          {img.plate}
                        </div>
                        <div className="mt-0.5 truncate text-[10px]">
                          {img.aspectHint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Cultural Background, Traditional Folktales & Modern Youth Viewpoints */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
                {sections.map((section) => (
                  <article
                    key={section.key}
                    className="flex flex-1 flex-col justify-center border border-white/12 bg-[#131b1f] px-5 py-4"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                      <h3 className="text-xs font-medium tracking-[0.18em] text-[#dfc48b] uppercase">
                        <span className="mr-2 tabular-nums text-[#c9aa6c]">
                          {section.index}
                        </span>
                        {section.label}
                      </h3>
                      <span className="text-[10px] tracking-[0.14em] text-[#8d8679] uppercase">
                        {activeCountry.name}
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-base sm:text-lg leading-relaxed text-[#f2ece0]">
                      {section.placeholderSummary}
                    </p>
                    <p className="mt-1.5 text-xs text-[#9b9384]">
                      {section.curationPrompt}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Detail Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 sm:px-7">
            <button
              type="button"
              onClick={() => handleSelectCountry(null)}
              className="inline-flex items-center gap-2 border border-[#c9aa6c]/45 bg-[#161f24] px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#f2ece0] uppercase transition-colors hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#d9bd82]" />
              Back to Exhibition Hall
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCycleTheme(-1)}
                className="inline-flex items-center gap-1 border border-white/15 bg-[#131a1e] px-3 py-2 text-[10px] tracking-[0.16em] text-[#cfc6b6] uppercase hover:border-[#c9aa6c]/60 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev Theme
              </button>
              <button
                type="button"
                onClick={() => handleCycleTheme(1)}
                className="inline-flex items-center gap-1 border border-white/15 bg-[#131a1e] px-3 py-2 text-[10px] tracking-[0.16em] text-[#cfc6b6] uppercase hover:border-[#c9aa6c]/60 whitespace-nowrap shrink-0"
              >
                Next Theme
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    );
  }

  // STATE A: MINIMAL GALLERY HUD OVERLAY (UNOBSTRUCTED 3D EXHIBITION ENVIRONMENT)
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-4 pt-24 pb-6 sm:px-8">
      {/* Slim Top Gallery Context Strip */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex w-full max-w-[960px] flex-wrap items-center justify-between gap-3 border border-[#c9aa6c]/35 bg-[#101518]/92 px-4 py-2.5 shadow-xl"
      >
        <div className="min-w-0 flex-1">
          <div className="text-[10px] tracking-[0.22em] text-[#d9bd82] uppercase">
            DISCOVER — EXPLORING SHARED ROOTS
          </div>
          <p className="mt-0.5 truncate text-xs text-[#e8e1d4]">
            {activeTheme
              ? `${activeTheme.index}. ${activeTheme.title} — Select a cultural booth (China, Japan, or South Korea).`
              : 'Select one of the five themed exhibition areas in the gallery or below.'}
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          {activeTheme && (
            <button
              type="button"
              onClick={() => onSelectTheme(null)}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-[#161d21] px-2.5 py-1.5 text-[10px] tracking-[0.14em] text-[#cbc3b4] uppercase transition-colors hover:border-[#c9aa6c]/60 hover:text-[#f5efe3] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3 w-3" />
              All Themes
            </button>
          )}
          <button
            type="button"
            onClick={onReturnCourtyard}
            className="inline-flex items-center gap-1.5 border border-[#c9aa6c]/45 bg-[#182126] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#efe8da] uppercase transition-colors hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
          >
            <Compass className="h-3.5 w-3.5 text-[#d9bd82]" />
            Courtyard
          </button>
        </div>
      </motion.div>

      {/* Bottom Gallery Navigation: Conditional 3 Cultural Booths + 5 Theme Tabs */}
      <div className="mx-auto flex w-full max-w-[1020px] flex-col items-center gap-2.5 px-8">
        <AnimatePresence>
          {activeTheme && (
            <motion.div
              key={`booths-${activeTheme.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto grid w-full max-w-[720px] grid-cols-3 gap-2.5"
            >
              {DISCOVER_COUNTRIES.map((country) => {
                const isHovered = hoveredCountryId === country.id;
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => handleSelectCountry(country.id)}
                    onMouseEnter={() => onHoverCountry(country.id)}
                    onMouseLeave={() => onHoverCountry(null)}
                    className={`group flex items-center justify-between border px-3.5 py-2.5 text-left transition-colors ${
                      isHovered
                        ? 'border-[#e3c688] bg-[#1a2328] text-[#faf4e8]'
                        : 'border-[#c9aa6c]/45 bg-[#101619]/94 text-[#efe8da] hover:border-[#e3c688]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium tracking-[0.16em] whitespace-nowrap">
                        {country.name} · {country.nativeLabel}
                      </div>
                      <div className="mt-0.5 truncate text-[10px] text-[#c9aa6c]">
                        {BOOTH_GARMENT_LABEL[country.id]}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#d9bd82] transition-transform group-hover:translate-x-0.5" />
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Five Exhibition Theme Selector Tabs */}
        <div className="pointer-events-auto grid w-full grid-cols-2 gap-1.5 border border-white/12 bg-[#101518]/94 p-1.5 shadow-2xl sm:grid-cols-5">
          {DISCOVER_THEMES.map((theme) => {
            const isSelected = theme.id === selectedThemeId;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelectTheme(theme.id)}
                className={`relative flex items-center gap-2 px-3 py-2 text-left transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#1c262b] text-[#faf4e8]'
                    : 'text-[#bdb5a6] hover:bg-[#161e22] hover:text-[#f2ece0]'
                }`}
              >
                <span
                  className={`text-[10px] font-medium tabular-nums ${
                    isSelected ? 'text-[#e3c688]' : 'text-[#8d8679]'
                  }`}
                >
                  {theme.index}
                </span>
                <span className="truncate text-[11px] font-medium tracking-wide">
                  {theme.shortTitle}
                </span>
                {isSelected && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[#c9aa6c]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
