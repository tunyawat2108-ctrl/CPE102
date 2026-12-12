import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Box,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Gamepad2,
  GraduationCap,
  Joystick,
  Lightbulb,
  Maximize2,
  MessageSquare,
  Presentation,
  Shield,
  Swords,
  Terminal,
  Users,
} from 'lucide-react';
import type { ViewbookPhoto, WeekEntry } from '../data/viewbookData';
import { ACCENT_THEMES } from '../utils/accentStyles';
import {
  getAllMediaForWeek,
  getWeekMediaLayout,
  stepPhotoIndex,
} from '../utils/viewbookFilters';
import { Interactive3DCard } from './Interactive3DCard';

const WEEK_DOMAIN_ICONS: Record<number, typeof Compass> = {
  1: Compass,
  2: Users,
  3: Box,
  4: Cpu,
  5: BrainCircuit,
  6: MessageSquare,
  7: Bot,
  8: Award,
  9: Gamepad2,
  10: Swords,
  11: Shield,
  12: Terminal,
  13: Presentation,
  14: Joystick,
  15: GraduationCap,
};

interface WeekCardProps {
  week: WeekEntry;
  onOpenPhoto: (photos: ViewbookPhoto[], index: number, title: string) => void;
}

export function WeekCard({ week, onOpenPhoto }: WeekCardProps) {
  const theme = ACCENT_THEMES[week.accent];
  const allWeekMedia = getAllMediaForWeek(week);
  const hasPhotos = week.photos.length > 0;
  const hasGameImages = Boolean(week.gameImages && week.gameImages.length > 0);
  const mediaLayout = getWeekMediaLayout(week.weekNumber, week.photos.length);
  const isHorizontalMarquee =
    mediaLayout === 'marquee-top' || mediaLayout === 'marquee-bottom';
  const isVerticalReel = mediaLayout === 'vertical-reel';
  const isSpotlight =
    mediaLayout === 'spotlight-horizontal' || mediaLayout === 'spotlight-vertical';
  const isVerticalSpotlight = mediaLayout === 'spotlight-vertical';
  const flipMediaLeft = week.weekNumber % 2 === 0;
  const isWeek15Showcase = week.weekNumber === 15;
  const DomainIcon = WEEK_DOMAIN_ICONS[week.weekNumber] ?? Compass;

  const cardRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const safeIndex =
    week.photos.length > 0 ? activeIndex % week.photos.length : 0;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isSpotlight || isHovered || !isInView) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const intervalMs = 1550 + (week.weekNumber % 3) * 140;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => stepPhotoIndex(prev, week.photos.length, 'next'));
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isSpotlight, isHovered, isInView, week.photos.length, week.weekNumber]);

  const openMediaItem = (photoId: string) => {
    const idx = allWeekMedia.findIndex((p) => p.id === photoId);
    onOpenPhoto(allWeekMedia, idx >= 0 ? idx : 0, `${week.code} — ${week.title}`);
  };

  const handleStep = (direction: 'prev' | 'next') => {
    setActiveIndex((prev) => stepPhotoIndex(prev, week.photos.length, direction));
  };

  const renderNarrativeBlocks = () => (
    <div className={isHorizontalMarquee ? 'grid gap-5 lg:grid-cols-12' : 'space-y-4'}>
      <div className={`grid gap-4 sm:grid-cols-2 ${isHorizontalMarquee ? 'lg:col-span-6' : ''}`}>
        <div
          className={`min-w-0 rounded-xl border ${theme.leftAccent} p-4 shadow-md sm:p-5`}
        >
          <div className="flex items-center gap-2 text-sm font-bold tracking-wide text-white">
            <BookOpen className={`h-4 w-4 shrink-0 ${theme.text}`} aria-hidden="true" />
            <span>Class topics</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#cfd6ee]">
            {week.classTopics.map((topic, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span
                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${theme.solidBg}`}
                  aria-hidden="true"
                />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-xl border border-[#4cc9f0]/35 bg-[#12172f] p-4 shadow-md sm:p-5">
          <div className="flex items-center gap-2 text-sm font-bold tracking-wide text-white">
            <Lightbulb className="h-4 w-4 shrink-0 text-[#f2c14e]" aria-hidden="true" />
            <span>What we learned</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#cfd6ee]">
            {week.whatWeLearned.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4cc9f0]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`min-w-0 rounded-xl border ${theme.border} ${theme.softBg} p-4 shadow-md sm:p-5 ${
          isHorizontalMarquee ? 'lg:col-span-6' : ''
        }`}
      >
        <div className={`flex items-center justify-between gap-2 text-sm font-bold tracking-wide ${theme.text}`}>
          <div className="flex items-center gap-2">
            <span>What we did</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>What we got</span>
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#98a2c8]">
            {week.code} Log
          </span>
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 rounded-lg border border-[#2d3560]/80 bg-[#0d1020]/75 p-3">
            <p className="text-xs font-semibold text-[#4cc9f0]">Task / Activity</p>
            <p className="mt-1 text-sm leading-relaxed text-[#e8ecf5]">
              {week.whatWeDid}
            </p>
          </div>
          <div className="min-w-0 rounded-lg border border-[#2d3560]/80 bg-[#0d1020]/75 p-3">
            <p className="text-xs font-semibold text-[#f2c14e]">Our takeaway</p>
            <p className="mt-1 text-sm leading-relaxed text-[#e8ecf5]">
              {week.whatWeGot}
            </p>
          </div>
        </div>
      </div>

      {/* Week 12 Authentic Ubuntu GNOME Desktop & LAMP Stack Interactive Visual Preview */}
      {week.weekNumber === 12 && (
        <div className="overflow-hidden rounded-2xl border border-[#77216F]/55 bg-gradient-to-br from-[#2C001E] via-[#3B0A30] to-[#1D122B] text-white shadow-md">
          <div className="flex items-center justify-between border-b border-white/15 bg-[#1B0718]/90 px-4 py-2 text-[11px]">
            <div className="flex items-center gap-2 font-mono font-semibold text-orange-300">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E95420]" aria-hidden="true" />
              <span>Ubuntu 24.04 LTS · VMware Guest OS</span>
            </div>
            <span className="font-mono text-[10px] text-slate-300">student@cpe102-vm:~</span>
          </div>

          <div className="grid gap-3 p-4 sm:grid-cols-12">
            <div className="hidden flex-col items-center gap-2.5 rounded-xl bg-black/35 py-2.5 sm:col-span-2 sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E95420] font-mono text-[10px] font-bold text-white">
                CLI
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 font-mono text-[10px] text-amber-300">
                DB
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 font-mono text-[10px] text-cyan-300">
                WWW
              </span>
            </div>

            <div className="min-w-0 rounded-xl border border-white/15 bg-[#110814]/95 p-3 font-mono text-[11px] leading-relaxed sm:col-span-10">
              <p className="text-emerald-400">
                student@cpe102-vm:~$ <span className="text-slate-100">sudo apt install apache2 php mysql-server</span>
              </p>
              <p className="text-slate-400">
                Setting up apache2, php8.3, mysql-server, phpmyadmin... [OK]
              </p>
              <p className="mt-1 text-emerald-400">
                student@cpe102-vm:~$ <span className="text-slate-100">curl -I http://localhost/phpinfo.php</span>
              </p>
              <p className="text-cyan-300">
                HTTP/1.1 200 OK · Server: Apache/2.4 (Ubuntu) · DB: MySQL Connected
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                <span className="rounded-md border border-[#E95420]/50 bg-[#E95420]/20 px-2 py-0.5 text-orange-200">
                  Ubuntu Server
                </span>
                <span className="rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2 py-0.5 text-cyan-200">
                  OpenSSH
                </span>
                <span className="rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-emerald-200">
                  Apache + PHP
                </span>
                <span className="rounded-md border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-amber-200">
                  phpMyAdmin
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderHorizontalActivityReel = () => (
    <div
      className={`overflow-hidden rounded-2xl border ${theme.reelBorder} bg-[#0d1020] pb-4 shadow-md`}
    >
      <div className={`h-1 w-full ${theme.topBar}`} aria-hidden="true" />
      <div className="mt-3 mb-3 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className={`font-display text-xs font-bold sm:text-sm ${theme.reelAccentText}`}>
            Activity Reel
          </span>
          <span className="rounded-md border border-[#2d3560] bg-[#161b33] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-white">
            {week.photos.length} photos
          </span>
        </div>
        <span className="text-[11px] text-[#98a2c8]">
          Hover to pause · Click any photo to enlarge
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <div className="animate-marquee-slow">
          {[0, 1].map((copyIdx) => (
            <div key={copyIdx} className="flex shrink-0 gap-4 pr-4">
              {week.photos.map((photo) => {
                const isContain =
                  photo.kind === 'manual' || photo.id === 'w11-p5';

                return (
                  <button
                    key={`${copyIdx}-${photo.id}`}
                    type="button"
                    onClick={() => openMediaItem(photo.id)}
                    aria-label={`Open ${photo.caption}`}
                    className="group relative w-60 shrink-0 overflow-hidden rounded-xl border border-[#2d3560] bg-[#161b33] shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#4cc9f0] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-[#4cc9f0] sm:w-68"
                  >
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden ${
                        isContain ? 'bg-slate-100' : 'bg-[#090d1b]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={copyIdx === 0 ? photo.alt : ''}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.06] ${
                          isContain
                            ? 'object-contain p-1'
                            : 'object-cover object-[50%_15%]'
                        }`}
                      />
                      <span className="pointer-events-none absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#0d1020]/90 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVerticalActivityReel = () => {
    const scrollDown = week.weekNumber % 2 === 1;

    const renderStreamTile = (photo: ViewbookPhoto, copyIdx: number) => {
      const isContain = photo.kind === 'manual' || photo.id === 'w11-p5';
      return (
        <button
          key={`${copyIdx}-${photo.id}`}
          type="button"
          onClick={() => openMediaItem(photo.id)}
          aria-label={`Open ${photo.caption}`}
          className="group relative mb-3.5 block w-full shrink-0 overflow-hidden rounded-xl border border-[#2d3560] bg-[#161b33] shadow-md transition-colors duration-200 hover:border-[#4cc9f0] focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
        >
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden ${
              isContain ? 'bg-slate-100' : 'bg-[#090d1b]'
            }`}
          >
            <img
              src={photo.src}
              alt={copyIdx === 0 ? photo.alt : ''}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.05] ${
                isContain ? 'object-contain p-1' : 'object-cover object-[50%_18%]'
              }`}
            />
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-[#0d1020]/90 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </button>
      );
    };

    return (
      <div
        className={`overflow-hidden rounded-2xl border ${theme.reelBorder} bg-[#0d1020] p-3.5 shadow-md sm:p-4`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`font-display text-xs font-bold sm:text-sm ${theme.reelAccentText}`}>
              Vertical Stream
            </span>
            <span className="rounded-md border border-[#2d3560] bg-[#161b33] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-white">
              {week.photos.length} photos
            </span>
          </div>
          <span className="text-[11px] text-[#98a2c8]">
            Single flow · Hover to pause
          </span>
        </div>

        <div className="vertical-reel-group relative h-[350px] overflow-hidden rounded-xl bg-[#090d1b] px-3 sm:h-[400px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-[#090d1b] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-[#090d1b] to-transparent"
          />

          <div className="h-full overflow-hidden">
            <div className={scrollDown ? 'animate-marquee-down' : 'animate-marquee-up'}>
              {[0, 1].map((copyIdx) => (
                <div key={copyIdx} className="flex flex-col">
                  {week.photos.map((photo) => renderStreamTile(photo, copyIdx))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <article
      ref={cardRef}
      id={`week-${week.weekNumber}`}
      data-testid={`week-card-${week.weekNumber}`}
      className="perf-week-card scroll-mt-24 overflow-hidden rounded-2xl border border-[#2d3560] bg-[#161b33] shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#4cc9f0]/60"
    >
      <div className={`h-2 w-full ${theme.topBar}`} aria-hidden="true" />

      {/* Dark Siam Breach Header Strip */}
      <div className={`relative overflow-hidden ${theme.headerBg} border-b border-[#2d3560] px-5 py-5 sm:px-8`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-8 hidden h-28 w-28 rounded-full border-2 border-dashed border-[#4cc9f0]/25 sm:block"
        />
        <div className="relative z-10 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#cfd6ee]">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums shadow-2xs ${theme.badgeBg}`}
              >
                <DomainIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{week.code}</span>
              </span>
              {week.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="text-[#4cc9f0]/50">
                    ·
                  </span>
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            <h3 className="mt-2.5 font-display text-[1.6rem] leading-tight font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
              {week.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#98a2c8] sm:text-base">
              {week.subtitle}
            </p>
          </div>

          <div className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[#4cc9f0]">
            {hasPhotos || hasGameImages
              ? `${allWeekMedia.length} ${allWeekMedia.length === 1 ? 'photo' : 'photos'}`
              : 'Semester Reflection'}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">
        {isHorizontalMarquee ? (
          <div className="space-y-6">
            {mediaLayout === 'marquee-top' ? (
              <>
                {renderHorizontalActivityReel()}
                {renderNarrativeBlocks()}
              </>
            ) : (
              <>
                {renderNarrativeBlocks()}
                {renderHorizontalActivityReel()}
              </>
            )}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
            <div
              className={`min-w-0 ${
                hasPhotos || isWeek15Showcase
                  ? `lg:col-span-7 ${flipMediaLeft && !isWeek15Showcase ? 'lg:order-2' : 'lg:order-1'}`
                  : 'lg:col-span-12'
              }`}
            >
              {renderNarrativeBlocks()}
            </div>

            {isWeek15Showcase ? (
              <div className="relative min-w-0 space-y-4 lg:col-span-5 lg:order-2">
                {/* Week 15 Real Final Exam Cheat Sheet + Lucky Penguin Photo (Horizon illustration removed) */}
                {week.photos[0] && (
                  <Interactive3DCard maxTilt={6} enableFloat={false}>
                    <button
                      type="button"
                      onClick={() => openMediaItem(week.photos[0].id)}
                      aria-label={`Open ${week.photos[0].caption}`}
                      className="group relative block w-full overflow-hidden rounded-2xl border border-[#2d3560] bg-[#10152b] text-left shadow-xl transition-all duration-200 hover:border-[#4cc9f0] hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090d1b]">
                        <img
                          src={week.photos[0].src}
                          alt={week.photos[0].alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                        />
                        <span className="pointer-events-none absolute top-3 left-3 rounded-lg border border-[#f2c14e]/50 bg-[#0d1020]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#f2c14e]">
                          FINAL EXAM DESK · 11 DEC
                        </span>
                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-[#0d1020]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>Enlarge</span>
                        </span>
                      </div>
                      <div className="border-t border-[#2d3560] px-4 py-3">
                        <p className="font-display text-sm font-bold text-white">
                          CPE102 Cheat Sheet &amp; Lucky Penguin
                        </p>
                        <p className="mt-0.5 text-xs text-[#98a2c8]">
                          {week.photos[0].caption}
                        </p>
                      </div>
                    </button>
                  </Interactive3DCard>
                )}
              </div>
            ) : (
              hasPhotos && (
                <div
                  className={`min-w-0 lg:col-span-5 ${flipMediaLeft ? 'lg:order-1' : 'lg:order-2'}`}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {isVerticalReel ? (
                    renderVerticalActivityReel()
                  ) : (
                    <div className={`rounded-2xl border ${theme.border} ${theme.softBg} p-3.5 sm:p-4`}>
                      {isSpotlight ? (
                        <>
                          <div className="mb-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`font-display text-xs font-bold ${theme.text} sm:text-sm`}>
                                {week.weekNumber === 14
                                  ? 'Activity Photos'
                                  : isVerticalSpotlight
                                    ? 'Vertical Spotlight'
                                    : 'Activity Spotlight'}
                              </span>
                              <span className="font-mono text-[11px] font-semibold tabular-nums text-[#98a2c8]">
                                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                                {String(week.photos.length).padStart(2, '0')}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleStep('prev')}
                                aria-label={`Previous photo in ${week.code}`}
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#2d3560] bg-[#0d1020] text-[#cfd6ee] transition-colors hover:border-[#4cc9f0] hover:text-white focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
                              >
                                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStep('next')}
                                aria-label={`Next photo in ${week.code}`}
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#2d3560] bg-[#0d1020] text-[#cfd6ee] transition-colors hover:border-[#4cc9f0] hover:text-white focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
                              >
                                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <Interactive3DCard maxTilt={5} enableFloat={false}>
                            <div className="relative overflow-hidden rounded-xl border border-[#2d3560] bg-[#090d1b] shadow-xs">
                              <div className="relative aspect-[4/3] w-full overflow-hidden">
                                <div
                                  className={
                                    isVerticalSpotlight
                                      ? 'flex h-full w-full flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                                      : 'flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                                  }
                                  style={{
                                    transform: isVerticalSpotlight
                                      ? `translateY(-${safeIndex * 100}%)`
                                      : `translateX(-${safeIndex * 100}%)`,
                                  }}
                                >
                                  {week.photos.map((photo) => {
                                    const isContain =
                                      photo.kind === 'manual' || photo.id === 'w11-p5';

                                    return (
                                      <button
                                        key={photo.id}
                                        type="button"
                                        onClick={() => openMediaItem(photo.id)}
                                        aria-label={`Open ${photo.caption}`}
                                        className={`group relative h-full w-full shrink-0 overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                                          isContain ? 'bg-slate-100' : 'bg-[#090d1b]'
                                        }`}
                                      >
                                        <img
                                          src={photo.src}
                                          alt={photo.alt}
                                          loading="lazy"
                                          referrerPolicy="no-referrer"
                                          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                                            isContain
                                              ? 'object-contain p-1.5'
                                              : 'object-cover object-[50%_15%]'
                                          }`}
                                        />
                                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-[#0d1020]/90 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                                          <span>Enlarge</span>
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </Interactive3DCard>

                          <div
                            className={`mt-2.5 grid gap-1.5 ${
                              week.photos.length === 4
                                ? 'grid-cols-4'
                                : week.photos.length === 5
                                  ? 'grid-cols-5'
                                  : 'grid-cols-6'
                            }`}
                          >
                            {week.photos.map((photo, idx) => {
                              const isActive = idx === safeIndex;
                              const isThumbContain =
                                photo.kind === 'manual' || photo.id === 'w11-p5';

                              return (
                                <button
                                  key={photo.id}
                                  type="button"
                                  onClick={() => setActiveIndex(idx)}
                                  aria-label={`Show photo ${idx + 1} of ${week.photos.length} for ${week.code}`}
                                  aria-current={isActive ? 'true' : undefined}
                                  className={`relative aspect-[4/3] overflow-hidden rounded-lg border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                                    isActive
                                      ? 'border-[#4cc9f0] ring-2 ring-[#4cc9f0]/80 opacity-100'
                                      : 'border-[#2d3560] opacity-60 hover:opacity-100'
                                  }`}
                                >
                                  <img
                                    src={photo.src}
                                    alt=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    className={`h-full w-full ${
                                      isThumbContain
                                        ? 'bg-white object-contain p-0.5'
                                        : 'object-cover object-[50%_15%]'
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className={`font-display text-xs font-bold ${theme.text} sm:text-sm`}>
                              {week.weekNumber === 12 ? 'Lab Manual Pages' : 'Activity Photos'}
                            </span>
                            <span className="text-[11px] text-[#98a2c8]">Click to enlarge</span>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                            {week.photos.map((photo) => {
                              const isManual = photo.kind === 'manual';
                              return (
                                <button
                                  key={photo.id}
                                  type="button"
                                  onClick={() => openMediaItem(photo.id)}
                                  aria-label={`Open ${photo.caption}`}
                                  className="group relative flex flex-col overflow-hidden rounded-xl border border-[#2d3560] bg-[#0d1020] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4cc9f0] hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
                                >
                                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090d1b]">
                                    <img
                                      src={photo.src}
                                      alt={photo.alt}
                                      loading="lazy"
                                      referrerPolicy="no-referrer"
                                      className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                                        isManual
                                          ? 'bg-slate-100 object-contain p-1'
                                          : 'object-cover object-[50%_15%]'
                                      }`}
                                    />
                                    <span className="pointer-events-none absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#0d1020]/90 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        )}

        {/* Week 14 Special Showcase: Full-bleed Game Cards in Siam Breach dark style */}
        {hasGameImages && week.gameImages && (
          <div className="mt-7 border-t border-[#2d3560] pt-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gamepad2 className="h-4 w-4 text-[#ff4d6d]" aria-hidden="true" />
                <h4 className="font-display text-base font-bold text-white sm:text-lg">
                  Games on Game Day ({week.gameImages.length} Games)
                </h4>
              </div>
              <span className="text-xs text-[#98a2c8]">Click to view full artwork</span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
              {week.gameImages.map((game) => {
                const isTransparentLogo = game.id === 'w14-g3';
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => openMediaItem(game.id)}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#2d3560] bg-[#10152b] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#ff4d6d] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d6d]"
                    aria-label={`Open ${game.gameTitle ?? game.caption}`}
                  >
                    <div
                      className={`aspect-[4/3] w-full overflow-hidden ${
                        isTransparentLogo
                          ? 'bg-gradient-to-br from-rose-100 via-rose-50 to-white px-3 py-2'
                          : 'bg-[#090d1b]'
                      }`}
                    >
                      <img
                        src={game.src}
                        alt={game.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.06] ${
                          isTransparentLogo
                            ? 'object-contain mix-blend-multiply'
                            : 'object-cover object-center'
                        }`}
                      />
                    </div>
                    <div className="border-t border-[#2d3560] px-2.5 py-2">
                      <p className="truncate text-xs font-semibold text-[#e8ecf5]">
                        {game.gameTitle ?? game.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
