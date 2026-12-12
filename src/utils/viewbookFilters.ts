import type { WeekCategory, WeekEntry, ViewbookPhoto } from '../data/viewbookData';

export type WeekMediaLayout =
  | 'none'
  | 'grid'
  | 'marquee-top'
  | 'marquee-bottom'
  | 'vertical-reel'
  | 'spotlight-horizontal'
  | 'spotlight-vertical';

export function filterWeeks(
  weeks: WeekEntry[],
  category: WeekCategory,
  searchQuery: string
): WeekEntry[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return weeks.filter((week) => {
    const matchesCategory = category === 'all' || week.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchableFields = [
      week.code,
      week.title,
      week.subtitle,
      ...week.tags,
      ...week.classTopics,
      ...week.whatWeLearned,
      week.whatWeDid,
      week.whatWeGot,
    ]
      .join(' ')
      .toLowerCase();

    return searchableFields.includes(normalizedQuery);
  });
}

export function countTotalWeekPhotos(weeks: WeekEntry[]): number {
  return weeks.reduce((sum, week) => {
    const activityCount = week.photos.length;
    const gameCount = week.gameImages ? week.gameImages.length : 0;
    return sum + activityCount + gameCount;
  }, 0);
}

export function getAllMediaForWeek(week: WeekEntry): ViewbookPhoto[] {
  return [...week.photos, ...(week.gameImages ?? [])];
}

export function stepPhotoIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next'
): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

export function shouldAutoRotateWeek(photoCount: number): boolean {
  return photoCount >= 3;
}

const MARQUEE_REEL_WEEKS = new Set([3, 6, 9, 13]);
const BOTTOM_MARQUEE_WEEKS = new Set([3, 9]);
const VERTICAL_REEL_WEEKS = new Set([4, 7, 10]);
const VERTICAL_SPOTLIGHT_WEEKS = new Set([2, 8, 14]);

export function isMarqueeWeek(weekNumber: number, photoCount: number): boolean {
  return photoCount >= 4 && MARQUEE_REEL_WEEKS.has(weekNumber);
}

export function getMarqueeReelPosition(
  weekNumber: number,
  photoCount: number
): 'top' | 'bottom' | null {
  if (!isMarqueeWeek(weekNumber, photoCount)) return null;
  return BOTTOM_MARQUEE_WEEKS.has(weekNumber) ? 'bottom' : 'top';
}

export function getWeekMediaLayout(
  weekNumber: number,
  photoCount: number
): WeekMediaLayout {
  if (photoCount <= 0) return 'none';
  if (photoCount < 3) return 'grid';

  const marqueePosition = getMarqueeReelPosition(weekNumber, photoCount);
  if (marqueePosition === 'top') return 'marquee-top';
  if (marqueePosition === 'bottom') return 'marquee-bottom';

  if (photoCount >= 4 && VERTICAL_REEL_WEEKS.has(weekNumber)) {
    return 'vertical-reel';
  }

  if (VERTICAL_SPOTLIGHT_WEEKS.has(weekNumber)) {
    return 'spotlight-vertical';
  }

  return 'spotlight-horizontal';
}

export function clampZoomScale(scale: number): number {
  return Math.min(2, Math.max(1, Number(scale.toFixed(2))));
}
