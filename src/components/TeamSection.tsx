import { ArrowUp, ExternalLink, Instagram } from 'lucide-react';
import { BRAND_ASSETS, TEAM_MEMBERS } from '../data/viewbookData';
import { ACCENT_THEMES } from '../utils/accentStyles';
import { Interactive3DCard } from './Interactive3DCard';
import { PixelLeavesOverlay } from './PixelLeavesOverlay';

export function TeamSection() {
  return (
    <>
      <section
        id="team"
        className="sb-band-void relative scroll-mt-16 overflow-x-clip border-t border-[#2d3560] py-16 text-[#e8ecf5] sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(76,201,240,0.12)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,77,109,0.12)_0%,transparent_70%)]"
        />

        <div className="absolute top-0 right-0 left-0 grid h-1.5 w-full grid-cols-5" aria-hidden="true">
          <div className="bg-[#ff4d6d]" />
          <div className="bg-[#f2c14e]" />
          <div className="bg-[#6be38f]" />
          <div className="bg-[#4cc9f0]" />
          <div className="bg-[#3b82f6]" />
        </div>

        <PixelLeavesOverlay tone="mixed" density="subtle" />

        <div className="sb-side-rails relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-3 text-center md:flex-row md:items-end md:justify-between md:text-left">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#f2c14e] sm:text-sm">
                4 Team Members · Different colors, one team!
              </p>
              <h2 className="mt-1.5 font-display text-[1.85rem] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                Team Members · Meet Our Legends
              </h2>
            </div>
            <p className="text-sm text-[#4cc9f0]">
              Click any member photo to open their Instagram profile
            </p>
          </div>

          <div className="mt-10 grid items-stretch grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => {
              const theme = ACCENT_THEMES[member.accent];
              const delayClass = idx % 2 === 1 ? 'animate-float-delay-1' : '';

              return (
                <Interactive3DCard
                  key={member.id}
                  maxTilt={7}
                  floatDelayClass={delayClass}
                  fullHeight
                  className="h-full"
                >
                  <a
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${member.name} Instagram (${member.instagramHandle})`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#2d3560] bg-[#161b33] shadow-lg transition-colors duration-200 hover:border-[#f2c14e]/80 hover:bg-[#1b2242] hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc9f0]"
                  >
                    <div className={`h-1.5 w-full shrink-0 ${theme.topBar}`} aria-hidden="true" />

                    <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#10152b]">
                      <img
                        src={member.photoSrc}
                        alt={member.photoAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.05] ${
                          member.isIllustration
                            ? 'object-cover object-center'
                            : 'object-cover object-[50%_15%]'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d1020]/85 via-[#0d1020]/30 to-transparent"
                      />
                      <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-[#0d1020]/90 px-2.5 py-1 text-xs font-semibold text-white transition-colors group-hover:border-[#f2c14e] group-hover:bg-[#f2c14e] group-hover:text-[#0d1020]">
                        <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open IG</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <p className="min-h-[3rem] font-display text-base font-bold leading-snug text-white transition-colors group-hover:text-[#f2c14e]">
                          {member.name}
                        </p>
                        <p className="mt-1 font-mono text-xs font-medium tabular-nums text-[#cfd6ee]">
                          {member.studentId}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#2d3560] pt-2.5 text-xs text-[#4cc9f0]">
                        <span className="inline-flex items-center gap-1.5 truncate font-medium">
                          <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{member.instagramHandle}</span>
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </div>
                    </div>
                  </a>
                </Interactive3DCard>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#2d3560] bg-[#080b18] py-8 text-[#98a2c8]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-10">
          <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-3">
            <img
              src={BRAND_ASSETS.lockupSrc}
              alt={BRAND_ASSETS.lockupAlt}
              className="h-8 w-auto shrink-0 object-contain"
            />
            <p className="text-center sm:text-left">
              Our CPE Journey · CPE102 Engineering Exploration · KMUTT · 2026
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#f2c14e] focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
