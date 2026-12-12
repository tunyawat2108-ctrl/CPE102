import { Search, X } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  type WeekCategory,
  type WeekEntry,
} from '../data/viewbookData';
import { ACCENT_THEMES } from '../utils/accentStyles';

interface WeekIndexBarProps {
  weeks: WeekEntry[];
  filteredWeeks: WeekEntry[];
  activeCategory: WeekCategory;
  searchQuery: string;
  onSelectCategory: (category: WeekCategory) => void;
  onSearchChange: (query: string) => void;
  onJumpToWeek: (weekNumber: number) => void;
}

export function WeekIndexBar({
  weeks,
  filteredWeeks,
  activeCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onJumpToWeek,
}: WeekIndexBarProps) {
  const visibleWeekNumbers = new Set(filteredWeeks.map((w) => w.weekNumber));

  return (
    <div className="mb-10 overflow-hidden rounded-3xl border border-[#2d3560] bg-[#161b33] shadow-2xl">
      <div className="relative overflow-hidden border-b border-[#2d3560] bg-[#11162c] px-5 py-6 text-white sm:px-8 sm:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-70"
        />
        <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#4cc9f0]">
              Weekly Archive · Course Outline (Weeks 01–15)
            </p>
            <h2 className="mt-1 font-display text-[1.7rem] font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.25rem]">
              What we learned, week by week
            </h2>
          </div>

          <div className="relative w-full lg:w-76">
            <label htmlFor="week-search" className="sr-only">
              Search weeks by topic, tool, or activity
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#98a2c8]"
              aria-hidden="true"
            />
            <input
              id="week-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search CAD, ESP32, Unity, Ubuntu..."
              className="w-full rounded-xl border border-[#2d3560] bg-[#0d1020] py-2.5 pr-9 pl-10 text-sm text-white placeholder:text-[#8b93b8] transition-colors focus:border-[#4cc9f0] focus:bg-[#131830] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#98a2c8] hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter weeks by discipline"
          className="relative z-10 mt-5 flex flex-wrap gap-1.5 rounded-xl border border-[#2d3560] bg-[#0d1020]/80 p-1.5"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                  isActive
                    ? 'bg-[#f2c14e] text-[#0d1020] shadow-xs font-bold'
                    : 'text-[#cfd6ee] hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Jump Course Outline Grid 01–15 */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-xs text-[#98a2c8]">
          <span className="font-medium text-[#e8ecf5]">Course Outline · Quick jump to any week</span>
          <span className="font-mono tabular-nums">
            Showing {filteredWeeks.length} of {weeks.length} weeks
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {weeks.map((week) => {
            const isVisible = visibleWeekNumbers.has(week.weekNumber);
            const padded = String(week.weekNumber).padStart(2, '0');
            const theme = ACCENT_THEMES[week.accent];
            return (
              <button
                key={week.weekNumber}
                type="button"
                onClick={() => onJumpToWeek(week.weekNumber)}
                title={`Week ${padded}: ${week.title}`}
                className={`group relative flex flex-col items-start overflow-hidden rounded-xl border px-3 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                  isVisible
                    ? `border-[#2d3560] bg-[#10152b] text-[#e8ecf5] hover:-translate-y-0.5 hover:bg-[#192042] ${theme.hoverBorder}`
                    : 'border-[#202648] bg-[#0b0e1d] text-[#5e678c] hover:border-[#2d3560] hover:text-[#98a2c8]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className={`font-mono text-xs font-bold tabular-nums ${isVisible ? theme.text : 'text-[#5e678c]'}`}>
                    Week {padded}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${isVisible ? theme.solidBg : 'bg-[#2d3560]'}`}
                  />
                </div>
                <span className="mt-1 w-full truncate font-display text-xs font-bold">
                  {week.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
