import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ViewbookPhoto } from '../data/viewbookData';
import { clampZoomScale } from '../utils/viewbookFilters';

interface LightboxModalProps {
  photos: ViewbookPhoto[];
  currentIndex: number;
  title: string;
  onClose: () => void;
  onStep: (direction: 'prev' | 'next') => void;
  onSelectIndex: (index: number) => void;
}

const KIND_LABELS: Record<NonNullable<ViewbookPhoto['kind']>, string> = {
  activity: 'Activity Photo',
  game: 'Game Showcase',
  manual: 'Lab Manual',
};

export function LightboxModal({
  photos,
  currentIndex,
  title,
  onClose,
  onStep,
  onSelectIndex,
}: LightboxModalProps) {
  const activePhoto = photos[currentIndex];
  const [zoomScale, setZoomScale] = useState(1);

  useEffect(() => {
    setZoomScale(1);
  }, [currentIndex, photos]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onStep('next');
      if (event.key === 'ArrowLeft') onStep('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onStep]);

  if (!activePhoto) return null;

  const isZoomed = zoomScale > 1;
  const mediaLabel = activePhoto.kind ? KIND_LABELS[activePhoto.kind] : 'Activity Photo';

  const handleToggleZoom = () => {
    setZoomScale((prev) => clampZoomScale(prev > 1 ? 1 : 1.5));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo viewer`}
      className="fixed inset-0 z-50 flex flex-col bg-[#070C1E]/95 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top 5-Color Spectrum Bar */}
      <div className="grid h-1.5 w-full shrink-0 grid-cols-5" aria-hidden="true">
        <div className="bg-rose-500" />
        <div className="bg-amber-400" />
        <div className="bg-emerald-500" />
        <div className="bg-cyan-500" />
        <div className="bg-blue-600" />
      </div>

      {/* Header Bar */}
      <div
        className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#0B122B]/90 px-4 py-3 text-white sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300">
              {mediaLabel}
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums text-orange-300">
              {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
          </div>
          <p className="mt-1 truncate font-display text-sm font-bold text-white sm:text-lg">
            {title}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleToggleZoom}
            aria-label={isZoomed ? 'Reset image zoom' : 'Zoom in image'}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:border-cyan-400/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            {isZoomed ? (
              <>
                <ZoomOut className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span className="hidden sm:inline">100%</span>
              </>
            ) : (
              <>
                <ZoomIn className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:border-rose-400/70 hover:bg-rose-500/25 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Framed Gallery Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient radial backdrop glows so the lightbox stage feels rich */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-orange-500/12 blur-3xl"
        />

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onStep('prev')}
            aria-label="Previous photo"
            className="absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#0F1736]/90 text-white shadow-lg transition-all hover:scale-105 hover:border-cyan-400 hover:bg-cyan-500 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-cyan-400 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <div className="relative z-10 flex max-h-full max-w-5xl items-center justify-center overflow-auto rounded-2xl border border-white/15 bg-[#0F1736]/92 p-2 shadow-2xl sm:p-3">
          <img
            key={activePhoto.id}
            src={activePhoto.src}
            alt={activePhoto.alt}
            onClick={handleToggleZoom}
            referrerPolicy="no-referrer"
            style={{
              transform: `scale(${zoomScale})`,
              transformOrigin: 'center center',
            }}
            className={`animate-fade-photo max-h-[60vh] max-w-full rounded-xl object-contain transition-transform duration-300 ease-out sm:max-h-[64vh] ${
              isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onStep('next')}
            aria-label="Next photo"
            className="absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#0F1736]/90 text-white shadow-lg transition-all hover:scale-105 hover:border-cyan-400 hover:bg-cyan-500 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-cyan-400 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Info & Interactive Thumbnail Filmstrip */}
      <div
        className="shrink-0 border-t border-white/10 bg-[#0B122B]/95 px-4 py-3 text-slate-100 sm:px-6 sm:py-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-3">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-relaxed font-medium text-white sm:text-sm">
              {activePhoto.gameTitle ? `${activePhoto.gameTitle} — ` : ''}
              {activePhoto.caption}
            </p>
            <span className="shrink-0 font-mono text-[11px] text-slate-400">
              Click image to zoom · Esc to close
            </span>
          </div>

          {photos.length > 1 && (
            <div
              className="flex items-center justify-start gap-2 overflow-x-auto pt-1 pb-1 sm:justify-center"
              aria-label="Gallery filmstrip"
            >
              {photos.map((photo, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 sm:h-14 sm:w-20 ${
                      isActive
                        ? 'scale-105 border-orange-400 ring-2 ring-cyan-400/90 opacity-100'
                        : 'border-white/20 opacity-55 hover:opacity-95'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
