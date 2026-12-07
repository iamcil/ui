import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Button } from './Button';
import { IconButton } from './IconButton';

/* ── ImageViewer / Lightbox ───────────────────────────────────────────────── */

export interface GalleryPlate {
  id: string;
  title: string;
  caption: string;
  code: string;
  pattern: 'grid' | 'arch' | 'waves';
}

function PlateArtwork({
  pattern,
  className = '',
}: {
  pattern: GalleryPlate['pattern'];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      className={['w-full h-full text-ink-dim', className].join(' ')}
    >
      {pattern === 'arch' ? (
        <>
          <rect x="40" y="28" width="240" height="144" rx="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M90 172V104C90 65.34 121.34 34 160 34C198.66 34 230 65.34 230 104V172" stroke="currentColor" strokeWidth="1.5" />
          <line x1="160" y1="34" x2="160" y2="172" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        </>
      ) : pattern === 'waves' ? (
        <>
          <circle cx="160" cy="100" r="72" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="160" cy="100" r="48" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="160" cy="100" r="24" stroke="currentColor" strokeWidth="1" />
          <line x1="40" y1="100" x2="280" y2="100" stroke="currentColor" strokeWidth="1" />
        </>
      ) : (
        <>
          <rect x="36" y="24" width="112" height="68" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="172" y="24" width="112" height="68" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="36" y="108" width="248" height="68" rx="6" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

const SAMPLE_PLATES: GalleryPlate[] = [
  {
    id: 'p1',
    title: 'Modular Grid Plate',
    caption: 'Asymmetric 2-column architectural framing.',
    code: 'FIG 01',
    pattern: 'grid',
  },
  {
    id: 'p2',
    title: 'Portal Elevation',
    caption: 'Single-stroke monochrome arch elevation.',
    code: 'FIG 02',
    pattern: 'arch',
  },
  {
    id: 'p3',
    title: 'Concentric Axis',
    caption: 'Radial rhythm study on subtle paper.',
    code: 'FIG 03',
    pattern: 'waves',
  },
];

export function ImageViewer({
  plates = SAMPLE_PLATES,
}: {
  plates?: GalleryPlate[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setActiveIndex(null);
        setZoom(1);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((i) =>
          i === null ? null : (i + 1) % plates.length,
        );
        setZoom(1);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + plates.length) % plates.length,
        );
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [activeIndex, plates.length]);

  const activePlate = activeIndex !== null ? plates[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {plates.map((plate, idx) => (
          <button
            key={plate.id}
            type="button"
            onClick={() => {
              setActiveIndex(idx);
              setZoom(1);
            }}
            className="group text-left rounded-xl border border-line bg-surface p-3 hover:border-line-strong transition-colors cursor-pointer"
          >
            <div className="relative aspect-[16/10] rounded-lg bg-subtle-soft overflow-hidden">
              <PlateArtwork pattern={plate.pattern} />
              <span className="absolute top-2 right-2 h-7 w-7 rounded-sm bg-banner-pill border border-line inline-flex items-center justify-center text-ink-strong opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={12} strokeWidth={1.75} />
              </span>
            </div>
            <p className="mt-2.5 font-mono text-2xs text-ink-faint">
              {plate.code}
            </p>
            <p className="text-sm font-medium text-ink-strong truncate">
              {plate.title}
            </p>
          </button>
        ))}
      </div>

      {activePlate && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          className="fixed inset-0 z-50 flex flex-col bg-backdrop backdrop-blur-sm"
        >
          <div className="h-14 px-6 bg-surface/95 backdrop-blur-md border-b border-line flex items-center justify-between text-ink-strong shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tabular-nums text-ink-subtle">
                {activeIndex + 1} / {plates.length}
              </span>
              <span className="font-display text-sm font-semibold">
                {activePlate.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <IconButton
                variant="surface"
                size="sm"
                label="Zoom out"
                disabled={zoom <= 1}
                onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))}
              >
                <ZoomOut size={14} strokeWidth={1.75} />
              </IconButton>
              <span className="font-mono text-xs tabular-nums w-12 text-center">
                {zoom.toFixed(1)}x
              </span>
              <IconButton
                variant="surface"
                size="sm"
                label="Zoom in"
                disabled={zoom >= 2.5}
                onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.5).toFixed(1)))}
              >
                <ZoomIn size={14} strokeWidth={1.75} />
              </IconButton>
              <IconButton
                variant="surface"
                size="sm"
                label="Close lightbox"
                onClick={() => setActiveIndex(null)}
              >
                <X size={15} strokeWidth={1.75} />
              </IconButton>
            </div>
          </div>

          <div
            onClick={() => setActiveIndex(null)}
            className="flex-1 flex items-center justify-center p-6 overflow-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ transform: `scale(${zoom})` }}
              className="w-full max-w-2xl aspect-[16/10] rounded-xl border border-line bg-surface p-6 transition-transform duration-150"
            >
              <PlateArtwork pattern={activePlate.pattern} />
            </div>
          </div>

          <div className="h-14 px-6 bg-surface/95 backdrop-blur-md border-t border-line flex items-center justify-between text-ink-strong shrink-0">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ChevronLeft size={14} strokeWidth={1.75} />}
              onClick={() => {
                setActiveIndex((i) =>
                  i === null ? 0 : (i - 1 + plates.length) % plates.length,
                );
                setZoom(1);
              }}
            >
              Previous
            </Button>
            <p className="text-xs text-ink-subtle hidden sm:block">
              {activePlate.caption}
            </p>
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ChevronRight size={14} strokeWidth={1.75} />}
              onClick={() => {
                setActiveIndex((i) =>
                  i === null ? 0 : (i + 1) % plates.length,
                );
                setZoom(1);
              }}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}

/* ── MediaPlayer (Video / Audio Scrubber + Speed Controls) ────────────────── */

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MediaPlayer({
  mode = 'video',
  title = 'Monochrome Motion Study',
  src,
}: {
  mode?: 'video' | 'audio';
  title?: string;
  src?: string;
}) {
  const mediaRef = useRef<HTMLVideoElement & HTMLAudioElement>(null);
  const [duration, setDuration] = useState(src ? 0 : 90);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(src ? 0 : 24);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1 | 1.5 | 2>(1);

  useEffect(() => {
    if (src) return;
    if (!playing) return;
    const interval = window.setInterval(() => {
      setCurrentTime((t) => {
        const next = t + speed;
        if (next >= duration) {
          setPlaying(false);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [src, playing, speed, duration]);

  useEffect(() => {
    const el = mediaRef.current;
    if (!src || !el) return;
    el.muted = muted;
  }, [src, muted]);

  useEffect(() => {
    const el = mediaRef.current;
    if (!src || !el) return;
    el.playbackRate = speed;
  }, [src, speed]);

  const togglePlay = () => {
    const el = mediaRef.current;
    if (src && el) {
      if (el.paused) {
        void el.play();
        setPlaying(true);
      } else {
        el.pause();
        setPlaying(false);
      }
      return;
    }
    setPlaying((p) => !p);
  };

  const handleSeek = (nextTime: number) => {
    setCurrentTime(nextTime);
    if (src && mediaRef.current) {
      mediaRef.current.currentTime = nextTime;
    }
  };

  const safeDuration = Math.max(duration, 1);
  const progressPct = Math.min(100, (currentTime / safeDuration) * 100);
  const speeds: Array<0.5 | 1 | 1.5 | 2> = [0.5, 1, 1.5, 2];

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      {src && mode === 'audio' ? (
        <audio
          ref={mediaRef}
          src={src}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => setPlaying(false)}
          className="hidden"
        />
      ) : null}

      {mode === 'video' ? (
        <div className="relative aspect-[16/9] bg-subtle-soft border-b border-line flex items-center justify-center overflow-hidden">
          {src ? (
            <video
              ref={mediaRef}
              src={src}
              playsInline
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onEnded={() => setPlaying(false)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-end gap-2 h-16">
              {[0.4, 0.75, 0.55, 0.95, 0.65, 0.85, 0.5].map((bar, idx) => (
                <span
                  key={idx}
                  style={{
                    height: `${Math.round(
                      ((playing ? ((currentTime + idx * 7) % 10) / 10 : bar) *
                        0.7 +
                        0.25) *
                        100,
                    )}%`,
                  }}
                  className="w-2.5 rounded-sm bg-ink-strong transition-all duration-300"
                />
              ))}
            </div>
          )}
          <span className="absolute top-3 left-3 font-mono text-2xs px-2 py-0.5 rounded-sm bg-banner-pill border border-line text-ink-strong">
            {title}
          </span>
        </div>
      ) : null}

      <div className="p-4 space-y-3">
        {mode === 'audio' ? (
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-ink-strong">{title}</span>
            <span className="font-mono text-2xs text-ink-faint">AUDIO</span>
          </div>
        ) : null}

        {/* Scrubber */}
        <div className="relative h-4 flex items-center">
          <input
            type="range"
            min={0}
            max={safeDuration}
            value={Math.min(currentTime, safeDuration)}
            aria-label="Seek timeline"
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="peer absolute inset-0 z-10 w-full opacity-0 cursor-pointer"
          />
          <div className="w-full h-1.5 rounded-full bg-subtle border border-line-subtle overflow-hidden peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-line-focus">
            <div
              className="h-full bg-accent transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <IconButton
              variant="solid"
              size="sm"
              label={playing ? 'Pause' : 'Play'}
              onClick={togglePlay}
            >
              {playing ? (
                <Pause size={13} strokeWidth={1.75} />
              ) : (
                <Play size={13} strokeWidth={1.75} />
              )}
            </IconButton>

            <IconButton
              variant="outline"
              size="sm"
              label={muted ? 'Unmute' : 'Mute'}
              onClick={() => setMuted((m) => !m)}
            >
              {muted ? (
                <VolumeX size={13} strokeWidth={1.75} />
              ) : (
                <Volume2 size={13} strokeWidth={1.75} />
              )}
            </IconButton>

            <span className="font-mono text-xs tabular-nums text-ink-subtle ml-1">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
              setSpeed(speeds[nextIdx]);
            }}
            className="h-7 px-2.5 rounded-md border border-line bg-subtle hover:bg-hover font-mono text-2xs tabular-nums text-ink-strong cursor-pointer"
          >
            {speed}x
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── OnboardingTour (Spotlight Walkthrough) ───────────────────────────────── */

export interface TourStep {
  targetId: string;
  title: string;
  description: string;
}

export function OnboardingTour({
  steps,
  open,
  onClose,
}: {
  steps: TourStep[];
  open: boolean;
  onClose: () => void;
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const current = steps[stepIdx];

  useEffect(() => {
    if (!open || !current) return;
    const el = document.getElementById(current.targetId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const measure = () => {
      setRect(el.getBoundingClientRect());
    };
    const timer = window.setTimeout(measure, 220);
    window.addEventListener('resize', measure);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measure);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [open, current, onClose]);

  if (!open || !current) return null;

  const popoverTop = rect
    ? Math.min(window.innerHeight - 210, rect.bottom + 14)
    : 120;
  const popoverLeft = rect
    ? Math.min(window.innerWidth - 340, Math.max(16, rect.left))
    : 24;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Onboarding spotlight tour"
      className="fixed inset-0 z-50"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-backdrop backdrop-blur-[1px]"
      />

      {rect ? (
        <div
          aria-hidden="true"
          style={{
            top: rect.top - 6,
            left: rect.left - 6,
            width: rect.width + 12,
            height: rect.height + 12,
          }}
          className="fixed z-10 rounded-xl border-2 border-line-focus bg-transparent pointer-events-none"
        />
      ) : null}

      <div
        style={{ top: popoverTop, left: popoverLeft }}
        className="fixed z-20 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-surface p-5 space-y-4"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass size={15} strokeWidth={1.75} className="text-ink-strong" />
            <span className="font-mono text-2xs tabular-nums text-ink-faint">
              Step {stepIdx + 1} / {steps.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tour"
            className="text-ink-faint hover:text-ink-strong cursor-pointer"
          >
            <X size={14} strokeWidth={1.75} />
          </button>
        </div>

        <div className="space-y-1">
          <h3 className="font-display text-sm font-semibold text-ink-strong">
            {current.title}
          </h3>
          <p className="text-xs leading-5 text-ink-muted">
            {current.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
          >
            Skip
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              Back
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (stepIdx >= steps.length - 1) {
                  setStepIdx(0);
                  onClose();
                } else {
                  setStepIdx((i) => i + 1);
                }
              }}
            >
              {stepIdx >= steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── FormFieldset (FormWrapper / Fieldset with Character Counter) ─────────── */

export function FormFieldset({
  legend,
  description,
  charCount,
  maxLength,
  error,
  children,
}: {
  legend: string;
  description?: string;
  charCount?: number;
  maxLength?: number;
  error?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="rounded-xl border border-line bg-faint p-5 space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <legend className="font-display text-sm font-semibold text-ink-strong">
          {legend}
        </legend>
        {typeof charCount === 'number' && typeof maxLength === 'number' ? (
          <span
            className={[
              'font-mono text-2xs tabular-nums',
              charCount > maxLength ? 'text-danger-muted' : 'text-ink-faint',
            ].join(' ')}
          >
            {charCount} / {maxLength}
          </span>
        ) : null}
      </div>

      {description ? (
        <p className="text-xs text-ink-subtle -mt-2">{description}</p>
      ) : null}

      <div className="space-y-4">{children}</div>

      {error ? (
        <p role="alert" className="text-xs text-danger-muted">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
