import { useCallback, useMemo, useState } from 'react';
import {
  TEAM_MEMBERS,
  WEEKS,
  type ViewbookPhoto,
  type WeekCategory,
} from './data/viewbookData';
import {
  countTotalWeekPhotos,
  filterWeeks,
  stepPhotoIndex,
} from './utils/viewbookFilters';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { WeekIndexBar } from './components/WeekIndexBar';
import { WeekCard } from './components/WeekCard';
import { FinalProjectSection } from './components/FinalProjectSection';
import { JuniorsLetterSection } from './components/JuniorsLetterSection';
import { TeamSection } from './components/TeamSection';
import { LightboxModal } from './components/LightboxModal';

interface LightboxState {
  photos: ViewbookPhoto[];
  currentIndex: number;
  title: string;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<WeekCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const totalWeekPhotos = useMemo(() => countTotalWeekPhotos(WEEKS), []);
  const filteredWeeks = useMemo(
    () => filterWeeks(WEEKS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const handleOpenPhoto = useCallback(
    (photos: ViewbookPhoto[], index: number, title: string) => {
      setLightbox({ photos, currentIndex: index, title });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const handleStepLightbox = useCallback((direction: 'prev' | 'next') => {
    setLightbox((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        currentIndex: stepPhotoIndex(prev.currentIndex, prev.photos.length, direction),
      };
    });
  }, []);

  const handleSelectLightboxIndex = useCallback((index: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const safeIdx = Math.max(0, Math.min(index, prev.photos.length - 1));
      return {
        ...prev,
        currentIndex: safeIdx,
      };
    });
  }, []);

  const handleJumpToWeek = useCallback((weekNumber: number) => {
    setActiveCategory('all');
    setSearchQuery('');
    requestAnimationFrame(() => {
      const target = document.getElementById(`week-${weekNumber}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleSelectCategoryAndScroll = useCallback(
    (category: Exclude<WeekCategory, 'all'>) => {
      setActiveCategory(category);
      setSearchQuery('');
      requestAnimationFrame(() => {
        const target = document.getElementById('weeks');
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    []
  );

  const handleResetFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
  }, []);

  return (
    <div className="min-h-screen bg-[#0d1020] text-[#e8ecf5]">
      <Navbar />

      <main>
        {/* 1. หน้าปก (Cover) */}
        <HeroSection
          totalWeeks={WEEKS.length}
          totalPhotos={totalWeekPhotos}
          teamMemberCount={TEAM_MEMBERS.length}
        />

        {/* 2. Intro */}
        <IntroSection
          onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
          onOpenPhoto={handleOpenPhoto}
        />

        {/* 3. Weekly Archive + 4. Weeks 1–15 */}
        <section id="weeks" className="sb-band-cyberteal relative scroll-mt-16 overflow-x-clip py-14 sm:py-18">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(76,201,240,0.11)_0%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,77,109,0.11)_0%,transparent_70%)]"
          />

          <div className="sb-side-rails relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <WeekIndexBar
              weeks={WEEKS}
              filteredWeeks={filteredWeeks}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              onSelectCategory={setActiveCategory}
              onSearchChange={setSearchQuery}
              onJumpToWeek={handleJumpToWeek}
            />

            {filteredWeeks.length === 0 ? (
              <div className="rounded-2xl border border-[#2d3560] bg-[#161b33] px-6 py-12 text-center shadow-lg">
                <p className="font-display text-xl font-bold text-white">
                  No matching weeks found
                </p>
                <p className="mt-2 text-sm text-[#98a2c8]">
                  Try another keyword or reset the filter to view all 15 weeks.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#f2c14e] px-5 py-2.5 text-sm font-bold text-[#0d1020] transition-colors hover:bg-[#ffd670] focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {filteredWeeks.map((week) => (
                  <WeekCard
                    key={week.weekNumber}
                    week={week}
                    onOpenPhoto={handleOpenPhoto}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Final Project: SIAM BREACH Live Game & Animated Sprites */}
        <FinalProjectSection onOpenPhoto={handleOpenPhoto} />

        {/* Closing reflection before Members */}
        <JuniorsLetterSection />

        {/* 5. Member (4 members + Instagram photo links) */}
        <TeamSection />
      </main>

      {lightbox && (
        <LightboxModal
          photos={lightbox.photos}
          currentIndex={lightbox.currentIndex}
          title={lightbox.title}
          onClose={handleCloseLightbox}
          onStep={handleStepLightbox}
          onSelectIndex={handleSelectLightboxIndex}
        />
      )}
    </div>
  );
}
