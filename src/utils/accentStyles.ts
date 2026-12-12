import type { AccentColorKey } from '../data/viewbookData';

export interface AccentTheme {
  topBar: string;
  text: string;
  softBg: string;
  headerBg: string;
  badgeBg: string;
  border: string;
  leftAccent: string;
  hoverBorder: string;
  solidBg: string;
  reelBorder: string;
  reelAccentText: string;
}

export const ACCENT_THEMES: Record<AccentColorKey, AccentTheme> = {
  coral: {
    topBar: 'bg-gradient-to-r from-[#ff4d6d] via-[#fb923c] to-[#f2c14e]',
    text: 'text-[#ff758f]',
    softBg: 'bg-gradient-to-br from-[#191f3c] to-[#231932]',
    headerBg: 'bg-gradient-to-r from-[#1f1935] via-[#161b33] to-[#221d38]',
    badgeBg: 'bg-[#ff4d6d] text-[#0d1020]',
    border: 'border-[#ff4d6d]/35',
    leftAccent: 'border-[#ff4d6d]/35 bg-[#12172f]',
    hoverBorder: 'hover:border-[#ff4d6d]/70',
    solidBg: 'bg-[#ff4d6d]',
    reelBorder: 'border-[#ff4d6d]/45',
    reelAccentText: 'text-[#ff758f]',
  },
  cyan: {
    topBar: 'bg-gradient-to-r from-[#4cc9f0] via-[#38bdf8] to-[#3b82f6]',
    text: 'text-[#4cc9f0]',
    softBg: 'bg-gradient-to-br from-[#131d3a] to-[#11243f]',
    headerBg: 'bg-gradient-to-r from-[#122241] via-[#161b33] to-[#14203b]',
    badgeBg: 'bg-[#4cc9f0] text-[#0d1020]',
    border: 'border-[#4cc9f0]/35',
    leftAccent: 'border-[#4cc9f0]/35 bg-[#12172f]',
    hoverBorder: 'hover:border-[#4cc9f0]/70',
    solidBg: 'bg-[#4cc9f0]',
    reelBorder: 'border-[#4cc9f0]/45',
    reelAccentText: 'text-[#4cc9f0]',
  },
  amber: {
    topBar: 'bg-gradient-to-r from-[#f2c14e] via-[#fb923c] to-[#ff4d6d]',
    text: 'text-[#f2c14e]',
    softBg: 'bg-gradient-to-br from-[#1a1d39] to-[#261d2f]',
    headerBg: 'bg-gradient-to-r from-[#231f33] via-[#161b33] to-[#1d1c38]',
    badgeBg: 'bg-[#f2c14e] text-[#0d1020]',
    border: 'border-[#f2c14e]/35',
    leftAccent: 'border-[#f2c14e]/35 bg-[#12172f]',
    hoverBorder: 'hover:border-[#f2c14e]/70',
    solidBg: 'bg-[#f2c14e]',
    reelBorder: 'border-[#f2c14e]/45',
    reelAccentText: 'text-[#f2c14e]',
  },
  emerald: {
    topBar: 'bg-gradient-to-r from-[#6be38f] via-[#2dd4bf] to-[#4cc9f0]',
    text: 'text-[#6be38f]',
    softBg: 'bg-gradient-to-br from-[#122138] to-[#102635]',
    headerBg: 'bg-gradient-to-r from-[#122536] via-[#161b33] to-[#13203b]',
    badgeBg: 'bg-[#6be38f] text-[#0d1020]',
    border: 'border-[#6be38f]/35',
    leftAccent: 'border-[#6be38f]/35 bg-[#12172f]',
    hoverBorder: 'hover:border-[#6be38f]/70',
    solidBg: 'bg-[#6be38f]',
    reelBorder: 'border-[#6be38f]/45',
    reelAccentText: 'text-[#6be38f]',
  },
  cobalt: {
    topBar: 'bg-gradient-to-r from-[#60a5fa] via-[#818cf8] to-[#4cc9f0]',
    text: 'text-[#7dd3fc]',
    softBg: 'bg-gradient-to-br from-[#151b3a] to-[#182147]',
    headerBg: 'bg-gradient-to-r from-[#172047] via-[#161b33] to-[#131d3d]',
    badgeBg: 'bg-[#60a5fa] text-[#0d1020]',
    border: 'border-[#60a5fa]/35',
    leftAccent: 'border-[#60a5fa]/35 bg-[#12172f]',
    hoverBorder: 'hover:border-[#60a5fa]/70',
    solidBg: 'bg-[#60a5fa]',
    reelBorder: 'border-[#60a5fa]/45',
    reelAccentText: 'text-[#7dd3fc]',
  },
};
