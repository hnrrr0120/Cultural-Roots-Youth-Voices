import { CULTURAL_ZONES } from '../../types/courtyard';

interface WebGLFallbackProps {
  reason?: string;
  onRetry?: () => void;
}

export function WebGLFallback({ reason, onRetry }: WebGLFallbackProps) {
  return (
    <div className="min-h-screen w-full overflow-y-auto bg-[#0a1015] text-[#f3efe6]">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12 sm:px-10">
        <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#d4af6e]/20 pb-6">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#d4af6e] uppercase">
              A Trilateral Youth Cultural Story Lab
            </p>
            <h1 className="font-display mt-2 text-3xl sm:text-4xl font-medium tracking-[0.12em] text-[#f7f2e8]">
              CULTURAL ROOTS, YOUTH VOICES
            </h1>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded border border-[#d4af6e]/40 bg-[#141d24] px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#f2dfb7] transition-colors hover:border-[#d4af6e]"
            >
              Reload 3D Courtyard
            </button>
          )}
        </header>

        <div className="overflow-hidden rounded-xl border border-[#d4af6e]/20 bg-[#0e161d]">
          <div className="relative aspect-video w-full bg-[#111b22]">
            <img
              src="/assets/aistudio/image_6364e081.png"
              alt="Aerial twilight view of the Cultural Roots courtyard garden"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <p className="text-sm text-[#e0d8c8]">
              {reason ||
                'Interactive 3D rendering requires WebGL hardware acceleration, which is currently unavailable in this browser session.'}
            </p>
            <p className="mt-2 text-xs tracking-[0.1em] text-[#d4af6e]">
              Different cultures. Shared roots. One future.
            </p>
          </div>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CULTURAL_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="rounded-lg border border-white/10 bg-[#0e161d] p-5"
            >
              <div className="flex items-baseline gap-2 text-xs tracking-[0.14em] text-[#d4af6e]">
                <span>{zone.index}</span>
                <span>·</span>
                <span>{zone.subtitle}</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-medium tracking-[0.1em] text-[#f5efe3] uppercase">
                {zone.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#b9b0a1]">
                {zone.reflection}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
