import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Eye, EyeOff } from 'lucide-react';
import { CULTURAL_ZONES, ZONE_BY_ID, type ZoneId } from '../../types/courtyard';

interface NavigationInterfaceProps {
  activeZone: ZoneId;
  hoveredZone: ZoneId | null;
  onSelectZone: (zone: ZoneId) => void;
  onHoverZone: (zone: ZoneId | null) => void;
  onReturnCenter: () => void;
}

export function NavigationInterface({
  activeZone,
  hoveredZone,
  onSelectZone,
  onHoverZone,
  onReturnCenter,
}: NavigationInterfaceProps) {
  const [hudCollapsed, setHudCollapsed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        setHudCollapsed((prev) => !prev);
      } else if (e.key === 'Escape' && activeZone !== 'overview') {
        onReturnCenter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeZone, onReturnCenter]);

  const activeZoneDef = ZONE_BY_ID[activeZone];
  const topNavItems: Array<{ id: ZoneId; label: string }> = [
    { id: 'overview', label: 'HOME' },
    { id: 'discover', label: 'DISCOVER' },
    { id: 'dialogue', label: 'DIALOGUE' },
    { id: 'create', label: 'CREATE' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-6 sm:p-9">
      {/* Top Minimal Museum Header */}
      <header className="flex items-start justify-between gap-6">
        <button
          type="button"
          onClick={onReturnCenter}
          className="pointer-events-auto flex items-start gap-3.5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9aa6c]"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#c9aa6c]/45 bg-[#101619]/75 font-display text-sm text-[#d9bd82]"
          >
            和
          </span>
          <span className="flex flex-col">
            <span className="font-display text-base sm:text-xl font-medium tracking-[0.2em] text-[#efe8da] leading-snug">
              CULTURAL ROOTS,
              <br />
              YOUTH VOICES
            </span>
            <span className="mt-1.5 text-[10px] tracking-[0.24em] text-[#9b9384] uppercase">
              A Trilateral Youth Cultural Story Lab
            </span>
          </span>
        </button>

        <nav
          aria-label="Courtyard Zones"
          className="pointer-events-auto flex items-center gap-5 sm:gap-8 pt-1"
        >
          {topNavItems.map((item) => {
            const isCurrent =
              item.id === 'overview'
                ? activeZone === 'overview' || activeZone === 'entrance'
                : activeZone === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === 'overview' ? onReturnCenter() : onSelectZone(item.id)
                }
                onMouseEnter={() =>
                  item.id !== 'overview' ? onHoverZone(item.id) : undefined
                }
                onMouseLeave={() => onHoverZone(null)}
                className={`relative pb-1.5 text-[11px] font-medium tracking-[0.2em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9aa6c] ${
                  isCurrent
                    ? 'text-[#dfc48b]'
                    : 'text-[#b6afa2]/80 hover:text-[#f5efe3]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-200 ${
                    isCurrent ? 'bg-[#c9aa6c] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </header>

      {/* Bottom Editorial Footer & Compact Architectural Zone Dock */}
      <div className="flex items-end justify-between gap-6">
        {/* Bottom-Left Poetic Motto */}
        <div className="hidden sm:flex items-stretch gap-3.5 max-w-xs">
          <span className="w-px bg-[#c9aa6c]/50 shrink-0" aria-hidden="true" />
          <div className="flex flex-col justify-center">
            <p className="font-display italic text-sm leading-snug text-[#cbc3b4]">
              Different cultures. Shared roots. One future.
            </p>
            <p className="mt-1 text-[10px] tracking-[0.22em] text-[#7c766c]">
              不同文化 · 共同根脉 · 一个未来
            </p>
          </div>
        </div>

        {/* Bottom-Right Architectural Zone Tabs & Utility Controls */}
        <div className="ml-auto flex flex-col items-end gap-2.5">
          <AnimatePresence mode="wait">
            {!hudCollapsed &&
              activeZoneDef &&
              (activeZone === 'overview' || activeZone === 'entrance') && (
              <motion.div
                key={activeZoneDef.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto w-full max-w-[540px] border border-white/12 bg-[#101619]/90 px-4 py-3 shadow-2xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="text-[10px] tracking-[0.2em] text-[#c9aa6c] uppercase">
                    <span className="tabular-nums">{activeZoneDef.index}</span>
                    <span className="mx-2">—</span>
                    <span>{activeZoneDef.subtitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onReturnCenter}
                    className="text-[10px] tracking-[0.18em] text-[#cfc6b6] hover:text-[#f5efe3] uppercase whitespace-nowrap shrink-0"
                  >
                    Return to Center
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#d9d2c5]/90">
                  {activeZoneDef.reflection}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-3">
            <AnimatePresence initial={false}>
              {!hudCollapsed &&
                (activeZone === 'overview' || activeZone === 'entrance') && (
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-auto grid grid-cols-3 border border-white/12 bg-[#101619]/90 shadow-2xl divide-x divide-white/10"
                >
                  {CULTURAL_ZONES.map((zone) => {
                    const isSelected = activeZone === zone.id;
                    const isHovered = hoveredZone === zone.id;
                    const lit = isSelected || isHovered;

                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => onSelectZone(zone.id)}
                        onMouseEnter={() => onHoverZone(zone.id)}
                        onMouseLeave={() => onHoverZone(null)}
                        className={`relative flex flex-col items-start px-4 py-3 sm:px-5 sm:py-3.5 text-left transition-colors min-w-[120px] sm:min-w-[164px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9aa6c] ${
                          lit ? 'bg-[#172024]' : 'hover:bg-[#141c1f]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-[10px] tabular-nums tracking-[0.18em] text-[#9b9384]">
                          <span className={lit ? 'text-[#d9bd82]' : ''}>{zone.index}</span>
                          <span aria-hidden="true">—</span>
                        </div>
                        <span className="mt-1 font-display text-base sm:text-lg font-medium tracking-[0.06em] text-[#f2ece0]">
                          {zone.title}
                        </span>
                        <span className="mt-0.5 text-[9px] tracking-[0.16em] text-[#8d8679] uppercase whitespace-nowrap">
                          {zone.subtitle}
                        </span>
                        <span
                          className={`absolute bottom-0 left-3 right-3 h-px transition-opacity duration-200 ${
                            lit ? 'bg-[#c9aa6c] opacity-100' : 'opacity-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Compact Circular Control Icons */}
            <div className="pointer-events-auto flex flex-col gap-2">
              <button
                type="button"
                onClick={onReturnCenter}
                title="Return to Overview"
                aria-label="Return to Overview"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101619]/88 text-[#cfc6b6] transition-colors hover:border-[#c9aa6c]/70 hover:text-[#f5efe3] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9aa6c]"
              >
                <Compass className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setHudCollapsed((prev) => !prev)}
                title={hudCollapsed ? 'Show Interface (H)' : 'Hide Interface (H)'}
                aria-label={hudCollapsed ? 'Show Interface' : 'Hide Interface'}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101619]/88 text-[#cfc6b6] transition-colors hover:border-[#c9aa6c]/70 hover:text-[#f5efe3] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9aa6c]"
              >
                {hudCollapsed ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
