import { useState } from 'react';
import { ArrowUpRight, Compass, Cpu, Gamepad2, Layers, Maximize2, Network, Sparkles } from 'lucide-react';
import {
  INTRO_COPY,
  SYNTHESIS_SECTION,
  TEAM_THEME_MEDIA,
  type ViewbookPhoto,
  type WeekCategory,
} from '../data/viewbookData';
import { ACCENT_THEMES } from '../utils/accentStyles';
import type { CpeTeamColorId } from '../utils/sortingHatTeams';
import { EngineerSortingHat3D } from './EngineerSortingHat3D';
import { Interactive3DCard } from './Interactive3DCard';

interface IntroSectionProps {
  onSelectCategoryAndScroll: (category: Exclude<WeekCategory, 'all'>) => void;
  onOpenPhoto: (photos: ViewbookPhoto[], index: number, title: string) => void;
}

const DISCIPLINE_ICONS: Record<string, typeof Compass> = {
  Design: Compass,
  Hardware: Cpu,
  Intelligence: Sparkles,
  Projects: Layers,
  Systems: Network,
  Play: Gamepad2,
};

const TEAM_COLOR_CHIPS = [
  { label: 'Green', dot: '#22C55E' },
  { label: 'Yellow', dot: '#EAB308' },
  { label: 'Orange', dot: '#F97316' },
  { label: 'Red', dot: '#EF4444' },
  { label: 'Gray', dot: '#94A3B8' },
  { label: 'Blue', dot: '#3B82F6' },
];

export function IntroSection({
  onSelectCategoryAndScroll,
  onOpenPhoto,
}: IntroSectionProps) {
  const [sortedTeam, setSortedTeam] = useState<CpeTeamColorId>('orange');

  const themePhoto: ViewbookPhoto = {
    id: 'team-theme-banner',
    src: TEAM_THEME_MEDIA.src,
    alt: TEAM_THEME_MEDIA.alt,
    caption: TEAM_THEME_MEDIA.caption,
    orientation: 'portrait',
  };

  return (
    <section
      id="intro"
      className="sb-band-slate relative scroll-mt-16 overflow-x-clip border-b border-[#2d3560] py-14 sm:py-18"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -right-20 h-72 w-72 rounded-full bg-[#4cc9f0]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-20 h-72 w-72 rounded-full bg-[#ff4d6d]/12 blur-3xl"
      />

      <div className="sb-side-rails relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Siam Breach styled Course Intro Split */}
        <div className="relative grid w-full min-w-0 items-center gap-8 overflow-hidden rounded-3xl border border-[#2d3560] bg-[#161b33]/96 p-5 shadow-2xl sm:p-10 lg:grid-cols-12 lg:gap-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-6 hidden items-center gap-1.5 sm:flex"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff4d6d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f2c14e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#6be38f]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4cc9f0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3b82f6]" />
          </div>

          <div className="min-w-0 w-full lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#f2c14e] sm:text-sm">
              {INTRO_COPY.kicker}
            </p>
            <h2 className="mt-1.5 font-display text-[1.6rem] leading-[1.15] font-extrabold tracking-tight text-white text-balance break-words sm:text-4xl lg:text-[2.9rem]">
              “ {INTRO_COPY.heading} ”
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#cfd6ee] sm:text-base">
              {INTRO_COPY.lead}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#cfd6ee]">
              {INTRO_COPY.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#4cc9f0]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Featured Team Spirit Photo Spotlight with 3D Interactive Tilt */}
            <div className="mt-7 flex flex-col items-center gap-6 overflow-hidden rounded-2xl border border-[#2d3560] bg-[#10152b] p-5 text-white shadow-lg sm:flex-row sm:p-6">
              <Interactive3DCard maxTilt={9} className="shrink-0" floatDelayClass="animate-float-delay-1">
                <button
                  type="button"
                  onClick={() => onOpenPhoto([themePhoto], 0, 'Team Spirit')}
                  className="group relative block aspect-[9/16] w-44 overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff4d6d] via-[#f2c14e] to-[#4cc9f0] p-1 shadow-[0_14px_34px_rgba(76,201,240,0.22)] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(242,193,78,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc9f0] sm:w-52"
                  aria-label="Inspect full Team Spirit photo"
                >
                  <img
                    src={TEAM_THEME_MEDIA.src}
                    alt={TEAM_THEME_MEDIA.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-[13px] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-[#0d1020]/90 px-2.5 py-1 text-xs font-semibold text-white transition-colors group-hover:border-[#f2c14e] group-hover:bg-[#f2c14e] group-hover:text-[#0d1020]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Full size</span>
                  </span>
                </button>
              </Interactive3DCard>

              <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-left">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#f2c14e]">
                  TEAM SPIRIT · KMUTT CPE
                </p>
                <p className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  Different colors, one team!
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cfd6ee]">
                  {TEAM_THEME_MEDIA.caption}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start" aria-hidden="true">
                  {TEAM_COLOR_CHIPS.map((c) => (
                    <span
                      key={c.label}
                      className="inline-flex items-center gap-1 rounded-md border border-[#2d3560] bg-[#161b33] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#e8ecf5]"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.dot }} />
                      {c.label}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs font-medium text-[#4cc9f0]">
                  Click the photo to inspect full size
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 3D Gray Engineer Hard Hat — Team Color Sorting (Green/Yellow/Orange/Red/Gray/Blue) */}
          <div className="relative min-w-0 w-full lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -right-3 hidden h-24 w-24 rounded-full border-2 border-dashed border-[#f2c14e]/35 animate-spin-slow sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -left-3 hidden h-16 w-16 rotate-12 rounded-2xl border-2 border-[#4cc9f0]/30 sm:block"
            />

            <div className="relative w-full overflow-hidden rounded-2xl border border-[#2d3560] bg-[#0d1020] shadow-xl">
              <div className="grid h-1.5 w-full grid-cols-5" aria-hidden="true">
                <div className="bg-[#ff4d6d]" />
                <div className="bg-[#f2c14e]" />
                <div className="bg-[#6be38f]" />
                <div className="bg-[#4cc9f0]" />
                <div className="bg-[#3b82f6]" />
              </div>

              <EngineerSortingHat3D teamId={sortedTeam} onTeamChange={setSortedTeam} />

              <div className="border-t border-[#2d3560] bg-[#0f1429] px-4 py-3 text-xs text-[#cfd6ee]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display font-bold text-white">
                    CPE Sorting Hat · Gray ABS Shell
                  </span>
                  <span className="shrink-0 rounded-md border border-[#f2c14e]/40 bg-[#f2c14e]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#f2c14e]">
                    6 Team Colors
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Connect the Dots: What We Tried Along the Way */}
        <div id="what-we-tried" className="mt-14 scroll-mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wide text-[#4cc9f0] sm:text-sm">
                {SYNTHESIS_SECTION.label}
              </p>
              <h3 className="mt-1 font-display text-[1.7rem] font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.25rem]">
                {SYNTHESIS_SECTION.heading}
              </h3>
            </div>
            <p className="text-xs font-medium text-[#98a2c8]">
              Select any theme to filter the Weekly Archive below
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SYNTHESIS_SECTION.cards.map((card) => {
              const theme = ACCENT_THEMES[card.accent];
              const Icon = DISCIPLINE_ICONS[card.label] ?? Sparkles;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectCategoryAndScroll(card.linkedCategory)}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#2d3560] bg-[#161b33] text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-[#1b2242] hover:shadow-xl ${theme.hoverBorder} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc9f0]`}
                >
                  <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center gap-2 font-mono text-xs font-bold ${theme.text}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{card.label}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#8b93b8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-3 font-display text-xl font-bold text-white sm:text-[1.32rem]">
                      {card.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#cfd6ee]">
                      {card.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
