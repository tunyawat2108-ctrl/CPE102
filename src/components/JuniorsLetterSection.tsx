import { JUNIORS_LETTER } from '../data/viewbookData';
import { Interactive3DCard } from './Interactive3DCard';
import { PixelLeavesOverlay } from './PixelLeavesOverlay';

const COLLAGE_BANNER_SRC = '/src/assets/images/cpe_engineering_collage_1796934612694.jpg';

const TIP_BADGE_COLORS = [
  'bg-[#ff4d6d] text-[#0d1020]',
  'bg-[#4cc9f0] text-[#0d1020]',
  'bg-[#f2c14e] text-[#0d1020]',
  'bg-[#6be38f] text-[#0d1020]',
];

export function JuniorsLetterSection() {
  return (
    <section
      id="to-our-juniors"
      className="sb-band-dusk relative scroll-mt-16 overflow-x-clip border-t border-[#2d3560] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -left-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,77,109,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(76,201,240,0.14)_0%,transparent_70%)]"
      />

      <div className="sb-side-rails relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#ff758f] sm:text-sm">
              {JUNIORS_LETTER.label}
            </p>
            <h2 className="mt-2 font-display text-[1.9rem] font-extrabold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.65rem]">
              {JUNIORS_LETTER.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#cfd6ee] sm:text-base">
              {JUNIORS_LETTER.intro}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#2d3560] bg-[#161b33] shadow-2xl">
            <div className="grid h-1.5 w-full grid-cols-5" aria-hidden="true">
              <div className="bg-[#ff4d6d]" />
              <div className="bg-[#f2c14e]" />
              <div className="bg-[#6be38f]" />
              <div className="bg-[#4cc9f0]" />
              <div className="bg-[#3b82f6]" />
            </div>

            {/* Animated Living Engineering Artwork Banner */}
            <div className="relative overflow-hidden bg-[#0a0d1a] p-3 sm:p-5">
              <PixelLeavesOverlay tone="autumn" density="subtle" className="opacity-70" />
              <Interactive3DCard maxTilt={6} floatDelayClass="animate-float-delay-1">
                <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl border border-[#4cc9f0]/30 bg-[#131b3e] shadow-xl">
                  <img
                    src={COLLAGE_BANNER_SRC}
                    alt="Animated illustration of Computer Engineering student collaboration, circuits, robots, and games"
                    loading="lazy"
                    className="animate-ken-burns h-full w-full object-cover object-center"
                  />

                  {/* Subtle drifting holographic spark nodes & light sweep for living motion */}
                  <div
                    aria-hidden="true"
                    className="animate-scan-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#4cc9f0]/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="animate-spark-drift pointer-events-none absolute top-4 left-6 h-3 w-3 rotate-45 border border-[#f2c14e] bg-[#f2c14e]/35"
                  />
                  <span
                    aria-hidden="true"
                    className="animate-spark-drift animate-float-delay-1 pointer-events-none absolute bottom-10 left-1/3 h-2.5 w-2.5 rotate-45 border border-[#4cc9f0] bg-[#4cc9f0]/40"
                  />
                  <span
                    aria-hidden="true"
                    className="animate-spark-drift animate-float-delay-2 pointer-events-none absolute top-6 right-1/4 h-3 w-3 rotate-45 border border-[#ff4d6d] bg-[#ff4d6d]/35"
                  />

                  <span className="pointer-events-none absolute right-3 bottom-3 rounded-lg border border-[#4cc9f0]/40 bg-[#0d1020]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#4cc9f0]">
                    CPE102 · TEAM JOURNEY
                  </span>
                </div>
              </Interactive3DCard>
            </div>

            <div className="p-6 sm:p-10">
              <p className="font-display text-xl font-bold text-white sm:text-2xl">
                {JUNIORS_LETTER.greeting}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#cfd6ee] sm:text-base">
                {JUNIORS_LETTER.opening}
              </p>

              <ul className="mt-6 space-y-3.5">
                {JUNIORS_LETTER.tips.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-xl border border-[#2d3560] bg-[#10152b] px-4 py-3.5 text-sm leading-relaxed text-[#cfd6ee]"
                  >
                    <span
                      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums shadow-2xs ${
                        TIP_BADGE_COLORS[idx % TIP_BADGE_COLORS.length]
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <strong className="font-semibold text-white">{tip.lead}</strong>{' '}
                      <span>{tip.body}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-[#cfd6ee] sm:text-base">
                {JUNIORS_LETTER.closing}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#2d3560] pt-5">
                <p className="font-display text-sm font-bold text-white">
                  {JUNIORS_LETTER.signature}
                </p>
                <span className="rounded-lg border border-[#f2c14e]/45 bg-[#f2c14e]/15 px-3 py-1 font-mono text-xs font-semibold text-[#f2c14e]">
                  Different colors, one team!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
