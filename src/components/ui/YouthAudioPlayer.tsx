import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { AudioStoryEpisode } from '../../data/createGallery';
import { ExhibitionMediaFrame } from './ExhibitionMediaFrame';

interface YouthAudioPlayerProps {
  episode: AudioStoryEpisode;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function YouthAudioPlayer({ episode }: YouthAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noteTimerRef = useRef<number | null>(null);
  const noteIndexRef = useRef(0);

  // Reset when episode changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    noteIndexRef.current = 0;
  }, [episode.id]);

  // Playback progress & gentle Web Audio pentatonic soundscape preview
  useEffect(() => {
    if (!isPlaying) {
      if (noteTimerRef.current) {
        window.clearInterval(noteTimerRef.current);
        noteTimerRef.current = null;
      }
      return;
    }

    const tickInterval = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= episode.durationSeconds) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);

    const playSoftTone = () => {
      if (isMuted) return;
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
        const notes = episode.scaleNotes;
        const freq = notes[noteIndexRef.current % notes.length];
        noteIndexRef.current += 1;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.15);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.2);
      } catch {
        // Ignore audio context restrictions gracefully
      }
    };

    playSoftTone();
    noteTimerRef.current = window.setInterval(playSoftTone, 1100);

    return () => {
      window.clearInterval(tickInterval);
      if (noteTimerRef.current) {
        window.clearInterval(noteTimerRef.current);
        noteTimerRef.current = null;
      }
    };
  }, [isPlaying, isMuted, episode]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Draw waveform bar visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 56;
    const barW = w / bars;
    const progressRatio = currentTime / Math.max(1, episode.durationSeconds);

    for (let i = 0; i < bars; i++) {
      const seed = Math.sin(i * 0.72 + episode.id.length * 1.3) * 0.5 + 0.5;
      const pulse = isPlaying
        ? Math.sin(currentTime * 3.8 + i * 0.45) * 0.22
        : 0;
      const amp = Math.max(0.18, Math.min(0.95, 0.28 + seed * 0.52 + pulse));
      const barH = amp * (h - 6);
      const x = i * barW + 1.5;
      const y = (h - barH) * 0.5;
      const played = i / bars <= progressRatio;
      ctx.fillStyle = played ? '#d9bd82' : 'rgba(201, 170, 108, 0.26)';
      ctx.fillRect(x, y, Math.max(2, barW - 3), barH);
    }
  }, [currentTime, isPlaying, episode]);

  return (
    <div className="border border-[#c9aa6c]/35 bg-[#12191e] p-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 items-center">
        <div className="sm:col-span-4">
          <ExhibitionMediaFrame
            src={episode.coverImage}
            alt={episode.title}
            aspectClass="aspect-square"
            fallbackTitle={episode.title}
          />
        </div>

        <div className="sm:col-span-8 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-[#c9aa6c] uppercase">
            <span>
              {episode.category} · Sample Audio Preview
            </span>
            <span>{episode.language}</span>
          </div>

          <h4 className="font-display text-xl sm:text-2xl font-medium text-[#f5efe3]">
            {episode.title}
          </h4>

          <p className="text-xs leading-relaxed text-[#cfc6b6]">
            {episode.shortDescription}
          </p>

          <div className="text-[11px] text-[#9b9384]">
            Participants: {episode.participants}
          </div>

          {/* Interactive Waveform & Timeline */}
          <div className="mt-1 border border-white/10 bg-[#0d1216] px-3.5 py-3">
            <canvas
              ref={canvasRef}
              width={480}
              height={46}
              className="h-11 w-full cursor-pointer"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(
                  0,
                  Math.min(1, (e.clientX - rect.left) / rect.width)
                );
                setCurrentTime(ratio * episode.durationSeconds);
              }}
            />

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 border border-[#c9aa6c] bg-[#1a242a] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#f5efe3] uppercase transition-colors hover:bg-[#223038] whitespace-nowrap shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#e3c688]" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#e3c688]" />
                      Play Preview
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentTime(0);
                    setIsPlaying(false);
                  }}
                  aria-label="Restart episode"
                  className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#131a1f] text-[#cfc6b6] hover:border-[#c9aa6c]/60 hover:text-[#f5efe3]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#131a1f] text-[#cfc6b6] hover:border-[#c9aa6c]/60 hover:text-[#f5efe3]"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="font-mono text-[11px] tabular-nums text-[#cfc6b6]">
                {formatTime(currentTime)} / {episode.durationLabel}
              </div>
            </div>
          </div>

          {/* Synchronized Transcript Excerpts */}
          <div className="space-y-2 border-t border-white/10 pt-3">
            <div className="text-[10px] tracking-[0.18em] text-[#9b9384] uppercase">
              Transcript Highlights (Demonstration Excerpts)
            </div>
            {episode.transcriptHighlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 text-xs leading-relaxed text-[#dfd8ca]"
              >
                <span className="mt-0.5 shrink-0 font-mono text-[10px] tabular-nums text-[#c9aa6c]">
                  {item.time}
                </span>
                <div>
                  <span className="font-medium text-[#f2ece0]">{item.speaker}: </span>
                  <span className="text-[#c5bdb0]">{item.line}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
