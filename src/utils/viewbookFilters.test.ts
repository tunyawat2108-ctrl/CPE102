import test from 'node:test';
import assert from 'node:assert/strict';
import { TEAM_MEMBERS, WEEKS } from '../data/viewbookData';
import {
  filterWeeks,
  countTotalWeekPhotos,
  getAllMediaForWeek,
  stepPhotoIndex,
  shouldAutoRotateWeek,
  isMarqueeWeek,
  getMarqueeReelPosition,
  getWeekMediaLayout,
  clampZoomScale,
} from './viewbookFilters';

test('WEEKS contains exactly Weeks 1 through 15 in order', () => {
  assert.equal(WEEKS.length, 15);
  WEEKS.forEach((week, idx) => {
    assert.equal(week.weekNumber, idx + 1);
  });
});

test('Week 14 retains its 4 activity photos plus 7 game images including Poker & Slave', () => {
  const week14 = WEEKS.find((w) => w.weekNumber === 14);
  assert.ok(week14);
  assert.equal(week14.photos.length, 4);
  assert.equal(week14.gameImages?.length, 7);
  assert.equal(getAllMediaForWeek(week14).length, 11);
  const w14g7 = week14.gameImages?.find((g) => g.id === 'w14-g7');
  assert.equal(w14g7?.gameTitle, 'Poker & Slave');
  assert.equal(
    week14.gameImages?.some((g) => /Cards & Chips/i.test(g.gameTitle ?? '') || /Cards & Chips/i.test(g.caption)),
    false
  );
});

test('Week 15 includes the Final Exam Cheat Sheet photo', () => {
  const week15 = WEEKS.find((w) => w.weekNumber === 15);
  assert.ok(week15);
  assert.equal(week15.photos.length, 1);
  assert.equal(week15.photos[0].id, 'w15-p1');
});

test('Week 08 excludes the blurry 240x200 detail crop photo', () => {
  const week8 = WEEKS.find((w) => w.weekNumber === 8);
  assert.ok(week8);
  assert.equal(
    week8.photos.some((p) => p.src.includes('Week_08_Photo_02')),
    false
  );
  assert.equal(week8.photos.length, 5);
});

test('TEAM_MEMBERS contains all 4 members with student IDs and Instagram links', () => {
  assert.equal(TEAM_MEMBERS.length, 4);
  assert.deepEqual(
    TEAM_MEMBERS.map((m) => m.studentId),
    ['69070503414', '69070503413', '69070503480', '69070503441']
  );
  TEAM_MEMBERS.forEach((member) => {
    assert.ok(member.name.length > 0);
    assert.ok(member.instagramUrl.startsWith('https://www.instagram.com/'));
    assert.ok(member.photoSrc.length > 0);
  });
});

test('filterWeeks filters by category and keyword accurately', () => {
  const aiWeeks = filterWeeks(WEEKS, 'ai-data', '');
  assert.deepEqual(
    aiWeeks.map((w) => w.weekNumber),
    [5, 6]
  );

  const ubuntuMatches = filterWeeks(WEEKS, 'all', 'Ubuntu');
  assert.deepEqual(
    ubuntuMatches.map((w) => w.weekNumber),
    [12]
  );

  const noMatch = filterWeeks(WEEKS, 'all', 'nonexistent_topic_xyz');
  assert.equal(noMatch.length, 0);
});

test('countTotalWeekPhotos matches actual photo count across all weeks', () => {
  const total = countTotalWeekPhotos(WEEKS);
  assert.equal(total, 83);
});

test('stepPhotoIndex wraps cleanly in both directions', () => {
  assert.equal(stepPhotoIndex(0, 5, 'prev'), 4);
  assert.equal(stepPhotoIndex(4, 5, 'next'), 0);
  assert.equal(stepPhotoIndex(2, 5, 'next'), 3);
});

test('shouldAutoRotateWeek enables auto-cycling only for weeks with 3+ photos', () => {
  assert.equal(shouldAutoRotateWeek(0), false);
  assert.equal(shouldAutoRotateWeek(2), false);
  assert.equal(shouldAutoRotateWeek(3), true);
  assert.equal(shouldAutoRotateWeek(6), true);
});

test('isMarqueeWeek and getMarqueeReelPosition alternate bottom and top reels cleanly', () => {
  assert.equal(isMarqueeWeek(3, 6), true);
  assert.equal(isMarqueeWeek(6, 6), true);
  assert.equal(isMarqueeWeek(9, 6), true);
  assert.equal(isMarqueeWeek(13, 6), true);
  assert.equal(isMarqueeWeek(1, 6), false);
  assert.equal(isMarqueeWeek(15, 0), false);

  assert.equal(getMarqueeReelPosition(3, 6), 'bottom');
  assert.equal(getMarqueeReelPosition(6, 6), 'top');
  assert.equal(getMarqueeReelPosition(9, 6), 'bottom');
  assert.equal(getMarqueeReelPosition(13, 6), 'top');
  assert.equal(getMarqueeReelPosition(1, 6), null);
});

test('getWeekMediaLayout balances horizontal marquees, vertical reels, and slide spotlights', () => {
  assert.equal(getWeekMediaLayout(1, 6), 'spotlight-horizontal');
  assert.equal(getWeekMediaLayout(2, 6), 'spotlight-vertical');
  assert.equal(getWeekMediaLayout(3, 6), 'marquee-bottom');
  assert.equal(getWeekMediaLayout(4, 6), 'vertical-reel');
  assert.equal(getWeekMediaLayout(6, 6), 'marquee-top');
  assert.equal(getWeekMediaLayout(7, 6), 'vertical-reel');
  assert.equal(getWeekMediaLayout(8, 5), 'spotlight-vertical');
  assert.equal(getWeekMediaLayout(10, 6), 'vertical-reel');
  assert.equal(getWeekMediaLayout(12, 2), 'grid');
  assert.equal(getWeekMediaLayout(15, 1), 'grid');
});

test('clampZoomScale keeps lightbox zoom scale within 1x to 2x bounds', () => {
  assert.equal(clampZoomScale(0.5), 1);
  assert.equal(clampZoomScale(1.5), 1.5);
  assert.equal(clampZoomScale(2.8), 2);
});
