import { useEffect, useRef, useState } from 'react';
import { Captions, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { FilmProject } from '../../data/createGallery';
import { ExhibitionMediaFrame } from './ExhibitionMediaFrame';

interface CinematicFilmPlayerProps {
  film: FilmProject;
}

export function CinematicFilmPlayer({ film }: CinematicFilmPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0..100
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
  }, [film.id]);

  // Smooth storyboard screening timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + 0.5 >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 0.5;
      });
    }, 150);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeChapterIdx = Math.min(
    film.chapters.length - 1,
    Math.floor((progress / 100) * film.chapters.length)
  );
  const activeChapter = film.chapters[activeChapterIdx] ?? film.chapters[0];

  // Subtle ambient underscore when unmuted & playing
  useEffect(() => {
    if (!isPlaying || isMuted) return;
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtor();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(activeChapter.moodFreq, ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.45);
    } catch {
      // Ignore browser autoplay constraints
    }
  }, [activeChapterIdx, isPlaying, isMuted, activeChapter.moodFreq]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Gentle pan/zoom film motion
  const scale = 1 + (progress / 100) * 0.09;
  const shiftX = Math.sin((progress / 100) * Math.PI) * -1.8;

  return (
    <div className="border border-[#c9aa6c]/40 bg-[#0d1317]">
      {/* Screening Viewport */}
      <div className="relative overflow-hidden aspect-video bg-black">
        <div
          className="h-full w-full transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${scale.toFixed(3)}) translateX(${shiftX.toFixed(2)}%)`,
          }}
        >
          <ExhibitionMediaFrame
            src={film.coverImage}
            alt={film.title}
            aspectClass="h-full w-full border-0"
            fallbackTitle={film.title}
          />
        </div>

        {/* Measured Contrast Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35" />

        {/* Top Film Screening Header */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-[10px] tracking-[0.2em] text-[#e5dccb] uppercase">
          <span>
            Sample Exhibition Film · {film.participatingCountries.join(' · ')}
          </span>
          <span className="tabular-nums">{film.duration}</span>
        </div>

        {/* Center Play Trigger when Paused at Start */}
        {!isPlaying && progress === 0 && (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${film.title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/10"
          >
            <span className="flex h-16 w-16 items-center justify-center border border-[#d9bd82] bg-[#0f1518]/90 text-[#f5efe3] shadow-2xl transition-transform hover:scale-105">
              <Play className="ml-0.5 h-6 w-6 text-[#e3c688]" />
            </span>
          </button>
        )}

        {/* Subtitles Overlay */}
        {showSubtitles && (
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-col items-center text-center">
            <span className="text-[10px] tracking-[0.18em] text-[#d9bd82] uppercase">
              {activeChapter.time} · {activeChapter.title}
            </span>
            <p className="mt-1 max-w-2xl bg-[#090d10]/85 px-4 py-1.5 text-xs sm:text-sm text-[#f4efe6]">
              {activeChapter.caption}
            </p>
          </div>
        )}
      </div>

      {/* Player Control Strip */}
      <div className="border-t border-white/10 bg-[#12181d] px-4 py-3">
        {/* Progress Scrubber */}
        <div
          role="slider"
          aria-label="Film timeline"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = Math.max(
              0,
              Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
            );
            setProgress(pct);
          }}
          className="h-2 w-full cursor-pointer bg-white/10"
        >
          <div
            className="h-full bg-[#c9aa6c] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (progress >= 100) setProgress(0);
                setIsPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 border border-[#c9aa6c]/70 bg-[#182228] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#f5efe3] uppercase hover:border-[#c9aa6c] whitespace-nowrap shrink-0"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#e3c688]" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#e3c688]" />
                  {progress > 0 && progress < 100 ? 'Resume' : 'Play Screening'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setProgress(0);
                setIsPlaying(false);
              }}
              aria-label="Restart screening"
              className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#141b20] text-[#cfc6b6] hover:border-[#c9aa6c]/60"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Enable ambient score' : 'Mute ambient score'}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-[#141b20] px-2.5 py-1.5 text-[10px] tracking-[0.14em] text-[#cfc6b6] uppercase hover:border-[#c9aa6c]/60"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#e3c688]" />
              )}
              <span className="hidden sm:inline">{isMuted ? 'Score Off' : 'Score On'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubtitles((s) => !s)}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                showSubtitles
                  ? 'border-[#c9aa6c]/60 bg-[#1a2328] text-[#f2ece0]'
                  : 'border-white/15 bg-[#141b20] text-[#9b9384]'
              }`}
            >
              <Captions className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Captions</span>
            </button>
          </div>

          {/* Chapter Jump Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {film.chapters.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={ch.time}
                  type="button"
                  onClick={() =>
                    setProgress((idx / film.chapters.length) * 100 + 2)
                  }
                  className={`border px-2 py-1 text-[10px] tabular-nums transition-colors ${
                    active
                      ? 'border-[#c9aa6c] bg-[#1a2429] text-[#e3c688]'
                      : 'border-white/10 bg-[#101518] text-[#9b9384] hover:border-white/25'
                  }`}
                >
                  {ch.time}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
