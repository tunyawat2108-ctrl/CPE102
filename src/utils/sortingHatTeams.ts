export type CpeTeamColorId = 'green' | 'yellow' | 'orange' | 'red' | 'gray' | 'blue';

export interface CpeSortingTeam {
  id: CpeTeamColorId;
  name: string;
  thaiName: string;
  hex: string;
  glowHex: string;
  badgeTextClass: string;
  badgeBgClass: string;
  roleLine: string;
}

export const CPE_SORTING_TEAMS: CpeSortingTeam[] = [
  {
    id: 'green',
    name: 'Green Team',
    thaiName: 'สีเขียว',
    hex: '#22C55E',
    glowHex: '#4ADE80',
    badgeTextClass: 'text-emerald-300',
    badgeBgClass: 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200',
    roleLine: 'Circuit & Firmware Builders · CPE Squad',
  },
  {
    id: 'yellow',
    name: 'Yellow Team',
    thaiName: 'สีเหลือง',
    hex: '#EAB308',
    glowHex: '#FACC15',
    badgeTextClass: 'text-amber-300',
    badgeBgClass: 'border-amber-400/50 bg-amber-500/20 text-amber-200',
    roleLine: 'Vision, CAD & Prototyping · CPE Squad',
  },
  {
    id: 'orange',
    name: 'Orange Team',
    thaiName: 'สีส้ม',
    hex: '#F97316',
    glowHex: '#FB923C',
    badgeTextClass: 'text-orange-300',
    badgeBgClass: 'border-orange-400/50 bg-orange-500/20 text-orange-200',
    roleLine: 'Robotics & Field Challenge · CPE Squad',
  },
  {
    id: 'red',
    name: 'Red Team',
    thaiName: 'สีแดง',
    hex: '#EF4444',
    glowHex: '#F87171',
    badgeTextClass: 'text-rose-300',
    badgeBgClass: 'border-rose-400/50 bg-rose-500/20 text-rose-200',
    roleLine: 'Core Systems & Defense · CPE Squad',
  },
  {
    id: 'gray',
    name: 'Gray Team',
    thaiName: 'สีเทา',
    hex: '#94A3B8',
    glowHex: '#CBD5E1',
    badgeTextClass: 'text-slate-200',
    badgeBgClass: 'border-slate-400/50 bg-slate-500/25 text-slate-100',
    roleLine: 'Architecture & Shell Ops · CPE Squad',
  },
  {
    id: 'blue',
    name: 'Blue Team',
    thaiName: 'สีน้ำเงิน',
    hex: '#3B82F6',
    glowHex: '#60A5FA',
    badgeTextClass: 'text-sky-300',
    badgeBgClass: 'border-sky-400/50 bg-sky-500/20 text-sky-200',
    roleLine: 'Signal, Net & Cloud Craft · CPE Squad',
  },
];

export function getSortingTeamById(id: CpeTeamColorId): CpeSortingTeam {
  return CPE_SORTING_TEAMS.find((team) => team.id === id) ?? CPE_SORTING_TEAMS[0];
}

export function pickNextSortingTeam(
  currentId: CpeTeamColorId,
  randomFn: () => number = Math.random
): CpeSortingTeam {
  const candidates = CPE_SORTING_TEAMS.filter((team) => team.id !== currentId);
  const idx = Math.floor(Math.max(0, Math.min(0.999999, randomFn())) * candidates.length);
  return candidates[idx] ?? CPE_SORTING_TEAMS[0];
}
