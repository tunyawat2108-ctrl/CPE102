import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, HERO_COPY } from '../data/viewbookData';
import { Interactive3DCard } from './Interactive3DCard';
import { PixelLeavesOverlay } from './PixelLeavesOverlay';

interface HeroSectionProps {
  totalWeeks: number;
  totalPhotos: number;
  teamMemberCount: number;
}

export function HeroSection({
  totalWeeks,
  totalPhotos,
  teamMemberCount,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="sb-band-midnight relative overflow-x-clip border-b border-[#2d3560] text-[#e8ecf5]"
    >
      <img
        src={HERO_COPY.coverBackdropSrc}
        alt={HERO_COPY.coverBackdropAlt}
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 mix-blend-lighten"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0d1020]/94 via-[#161b33]/78 to-[#0a0d1a]/96"
      />
      <PixelLeavesOverlay tone="cyber" density="subtle" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,77,109,0.16)_0%,transparent_70%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[480px] w-[480px] sm:h-[520px] sm:w-[520px]"
      >
        <div className="absolute inset-16 rounded-full bg-[radial-gradient(circle,rgba(76,201,240,0.14)_0%,transparent_70%)]" />
        <svg viewBox="0 0 600 600" className="h-full w-full opacity-35" fill="none">
          <g className="animate-spin-slow">
            <circle
              cx="300"
              cy="300"
              r="240"
              stroke="#4cc9f0"
              strokeWidth="12"
              strokeDasharray="36 22"
            />
            <circle cx="300" cy="60" r="7" fill="#4cc9f0" />
            <circle cx="540" cy="300" r="5" fill="#f2c14e" />
          </g>
          <g className="animate-spin-reverse-slow">
            <circle
              cx="300"
              cy="300"
              r="185"
              stroke="#ff4d6d"
              strokeWidth="4"
              strokeDasharray="14 10"
            />
            <circle cx="300" cy="115" r="5" fill="#f2c14e" />
          </g>
          <circle
            cx="300"
            cy="300"
            r="130"
            stroke="#e8ecf5"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
        </svg>
      </div>

      {/* Siam Breach accent bar */}
      <div className="relative z-10 grid h-1.5 w-full grid-cols-5" aria-hidden="true">
        <div className="bg-[#ff4d6d]" />
        <div className="bg-[#f2c14e]" />
        <div className="bg-[#6be38f]" />
        <div className="bg-[#4cc9f0]" />
        <div className="bg-[#3b82f6]" />
      </div>

      <div className="sb-side-rails relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-18">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center md:col-span-6">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#4cc9f0] sm:text-sm">
                {HERO_COPY.badge}
              </p>

              <h1 className="mt-3 font-display text-[2.45rem] leading-[1.08] font-extrabold tracking-tight text-white text-balance sm:text-5xl lg:text-[4rem]">
                {HERO_COPY.headline}
              </h1>

              <p className="mt-3 font-display text-xl font-bold text-[#f2c14e] sm:text-2xl lg:text-[1.65rem]">
                {HERO_COPY.tagline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#cfd6ee]">
                {HERO_COPY.intro}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#intro"
                className="inline-flex items-center gap-2 rounded-xl bg-[#f2c14e] px-5 py-3 text-sm font-bold text-[#0d1020] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffd670] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc9f0]"
              >
                <span>{HERO_COPY.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="inline-flex items-center rounded-xl border border-[#4cc9f0]/40 bg-[#4cc9f0]/15 px-4 py-2.5 text-sm font-semibold text-[#9be7ff]">
                {HERO_COPY.sticker}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-4 md:col-span-6">
            <Interactive3DCard maxTilt={6}>
              <div className="group flex flex-col items-center gap-4 rounded-2xl border border-[#2d3560] bg-[#161b33]/92 p-4 text-center shadow-xl transition-colors duration-300 hover:border-[#4cc9f0]/65 sm:flex-row sm:p-5 sm:text-left">
                <div className="relative flex h-22 w-22 shrink-0 items-center justify-center rounded-full border-2 border-[#f2c14e]/85 bg-[#0d1020] p-1.5 shadow-[0_0_24px_rgba(242,193,78,0.22)] sm:h-24 sm:w-24">
                  <img
                    src={BRAND_ASSETS.sealSrc}
                    alt={BRAND_ASSETS.sealAlt}
                    className="h-full w-full rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-col items-center sm:items-start">
                  <img
                    src={BRAND_ASSETS.lockupSrc}
                    alt={BRAND_ASSETS.lockupAlt}
                    className="h-12 w-auto object-contain sm:h-14"
                  />
                  <p className="mt-1.5 text-xs font-semibold text-white sm:text-sm">
                    King Mongkut&apos;s University of Technology Thonburi
                  </p>
                  <p className="font-mono text-[11px] font-medium text-[#4cc9f0] sm:text-xs">
                    Department of Computer Engineering · CPE102
                  </p>
                </div>
              </div>
            </Interactive3DCard>

            <Interactive3DCard maxTilt={7} floatDelayClass="animate-float-delay-2">
              <div className="group relative overflow-hidden rounded-2xl border border-[#2d3560] bg-[#161b33] p-2 shadow-xl transition-colors duration-300 hover:border-[#ff4d6d]/65">
                <div className="overflow-hidden rounded-xl bg-[#0d1020]">
                  <div className="aspect-[8/3] w-full overflow-hidden bg-white">
                    <img
                      src={HERO_COPY.bannerSrc}
                      alt={HERO_COPY.bannerAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-[#2d3560] bg-[#12162c] px-4 py-3 text-xs text-[#98a2c8]">
                    <span className="truncate font-semibold text-white">Engineering Exploration Theme</span>
                    <span className="shrink-0 font-mono font-medium tabular-nums text-[#4cc9f0]">CPE102 · 2026</span>
                  </div>
                </div>
              </div>
            </Interactive3DCard>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#2d3560] pt-8 sm:grid-cols-3">
          <div className="rounded-xl border border-[#2d3560] bg-[#161b33]/85 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f2c14e]/60">
            <p className="font-mono text-2xl font-bold tabular-nums text-[#f2c14e] sm:text-3xl">
              {totalWeeks}
            </p>
            <p className="mt-1 text-sm font-medium text-[#cfd6ee]">Weekly chapters</p>
          </div>

          <div className="rounded-xl border border-[#2d3560] bg-[#161b33]/85 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4cc9f0]/60">
            <p className="font-mono text-2xl font-bold tabular-nums text-[#4cc9f0] sm:text-3xl">
              {totalPhotos}
            </p>
            <p className="mt-1 text-sm font-medium text-[#cfd6ee]">Activity &amp; game photos</p>
          </div>

          <div className="rounded-xl border border-[#2d3560] bg-[#161b33]/85 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6be38f]/60">
            <p className="font-mono text-2xl font-bold tabular-nums text-[#6be38f] sm:text-3xl">
              {teamMemberCount}
            </p>
            <p className="mt-1 text-sm font-medium text-[#cfd6ee]">Team members</p>
          </div>
        </div>
      </div>

      <div
        className="relative z-10 overflow-hidden border-t border-[#2d3560] bg-[#080b18] py-2.5 text-[#e8ecf5]"
        aria-label="Viewbook highlights"
      >
        <div className="animate-marquee text-xs font-medium tracking-wide sm:text-sm">
          {[0, 1, 2, 3].map((repeatIdx) => (
            <div key={repeatIdx} className="flex shrink-0 items-center">
              {HERO_COPY.tickerItems.map((item, idx) => (
                <span key={`${repeatIdx}-${idx}`} className="mx-5 flex items-center gap-5 whitespace-nowrap">
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#f2c14e]">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
