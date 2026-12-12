import { useState } from 'react';
import { ExternalLink, Gamepad2, Maximize2, Monitor, Smartphone, Tablet } from 'lucide-react';
import { FINAL_PROJECT_SIAM_BREACH, type ViewbookPhoto } from '../data/viewbookData';
import type { SiamBreachActorId } from '../utils/siamBreachModels';
import { Interactive3DCard } from './Interactive3DCard';
import {
  SiamBreachCharacterTurntable3D,
  SiamBreachWalkParade3D,
} from './SiamBreachModelsStage3D';

interface FinalProjectSectionProps {
  onOpenPhoto: (photos: ViewbookPhoto[], index: number, title: string) => void;
}

const MODE_ICONS: Record<string, typeof Monitor> = {
  Computer: Monitor,
  'Tablet / iPad': Tablet,
  Phone: Smartphone,
};

export function FinalProjectSection({ onOpenPhoto }: FinalProjectSectionProps) {
  const [selectedActorId, setSelectedActorId] = useState<SiamBreachActorId>('faye');

  const galleryPhotos: ViewbookPhoto[] = FINAL_PROJECT_SIAM_BREACH.screenshots.map((shot) => ({
    id: shot.id,
    src: shot.src,
    alt: shot.alt,
    caption: shot.caption,
    orientation: shot.orientation,
  }));

  const openScreenshot = (idx: number) => {
    onOpenPhoto(galleryPhotos, idx, 'Final Project — SIAM BREACH');
  };

  return (
    <section
      id="final-project"
      data-testid="final-project-section"
      className="sb-band-neonindigo relative scroll-mt-16 overflow-x-clip border-t border-[#2d3560] py-16 text-[#e8ecf5] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,77,109,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(76,201,240,0.14)_0%,transparent_70%)]"
      />

      <div className="absolute top-0 right-0 left-0 grid h-1.5 w-full grid-cols-5" aria-hidden="true">
        <div className="bg-[#ff4d6d]" />
        <div className="bg-[#f2c14e]" />
        <div className="bg-[#6be38f]" />
        <div className="bg-[#4cc9f0]" />
        <div className="bg-[#3b82f6]" />
      </div>

      <div className="sb-side-rails relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative & Play CTA */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#4cc9f0] sm:text-sm">
              {FINAL_PROJECT_SIAM_BREACH.label}
            </p>
            <h2 className="mt-2 font-display text-[2.1rem] leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {FINAL_PROJECT_SIAM_BREACH.title}
            </h2>
            <p className="mt-2 font-mono text-xs font-semibold text-[#f2c14e] sm:text-sm">
              {FINAL_PROJECT_SIAM_BREACH.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#cfd6ee] sm:text-base">
              {FINAL_PROJECT_SIAM_BREACH.description}
            </p>

            {/* Cross-Device Modes */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {FINAL_PROJECT_SIAM_BREACH.modes.map((mode) => {
                const Icon = MODE_ICONS[mode.name] ?? Monitor;
                return (
                  <div
                    key={mode.name}
                    className="rounded-xl border border-[#2d3560] bg-[#161b33]/90 p-3"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#4cc9f0]">
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{mode.name}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#98a2c8]">
                      {mode.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={FINAL_PROJECT_SIAM_BREACH.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#f2c14e] px-5 py-3 text-sm font-bold text-[#0d1020] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffd670] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc9f0]"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                <span>{FINAL_PROJECT_SIAM_BREACH.ctaLabel}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => openScreenshot(1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#4cc9f0]/40 bg-[#4cc9f0]/15 px-4 py-3 text-xs font-semibold text-[#9be7ff] transition-colors hover:bg-[#4cc9f0]/25 focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Device Select Screen</span>
              </button>
            </div>
          </div>

          {/* Right Primary Hero Screenshot */}
          <div className="min-w-0 lg:col-span-7">
            <Interactive3DCard maxTilt={5}>
              <div className="overflow-hidden rounded-2xl border border-[#4cc9f0]/35 bg-[#090d1b] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#2d3560] bg-[#161b33] px-4 py-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff4d6d]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f2c14e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6be38f]" />
                    <span className="ml-1 font-mono text-[11px] font-semibold text-[#cfd6ee]">
                      siam-breach.siam-breach.workers.dev
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#4cc9f0]">
                    PHASER 3 + THREE.JS VOXELS
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openScreenshot(0)}
                  aria-label="Open full-size SIAM BREACH game screenshot"
                  className="group relative block aspect-[16/9] w-full overflow-hidden bg-[#090d1b] text-left focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
                >
                  <img
                    src={FINAL_PROJECT_SIAM_BREACH.screenshots[0].src}
                    alt={FINAL_PROJECT_SIAM_BREACH.screenshots[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-[#0d1020]/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors group-hover:border-[#f2c14e] group-hover:bg-[#f2c14e] group-hover:text-[#0d1020]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Screenshot</span>
                  </span>
                </button>
              </div>
            </Interactive3DCard>
          </div>
        </div>

        {/* Live 3D Pixel/Voxel Walk Parade + Real Game NPCs + Dedicated 360 Rotating Inspector */}
        <div className="mt-10 space-y-6">
          <SiamBreachWalkParade3D
            selectedActorId={selectedActorId}
            onSelectActor={setSelectedActorId}
          />

          <SiamBreachCharacterTurntable3D
            selectedActorId={selectedActorId}
            onSelectActor={setSelectedActorId}
          />
        </div>
      </div>
    </section>
  );
}
