import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CPE_SORTING_TEAMS,
  getSortingTeamById,
  pickNextSortingTeam,
  type CpeTeamColorId,
} from './sortingHatTeams';

test('CPE_SORTING_TEAMS contains all 6 expected CPE sorting colors', () => {
  const ids = CPE_SORTING_TEAMS.map((t) => t.id);
  assert.deepEqual(ids, ['green', 'yellow', 'orange', 'red', 'gray', 'blue']);
  CPE_SORTING_TEAMS.forEach((team) => {
    assert.ok(team.hex.startsWith('#'));
    assert.ok(team.thaiName.length > 0);
  });
});

test('getSortingTeamById returns exact matching team or falls back cleanly', () => {
  assert.equal(getSortingTeamById('blue').name, 'Blue Team');
  assert.equal(getSortingTeamById('gray').thaiName, 'สีเทา');
  assert.equal(getSortingTeamById('unknown' as CpeTeamColorId).id, 'green');
});

test('pickNextSortingTeam never immediately repeats the current team color', () => {
  const allIds: CpeTeamColorId[] = ['green', 'yellow', 'orange', 'red', 'gray', 'blue'];
  for (const current of allIds) {
    for (const r of [0, 0.25, 0.5, 0.75, 0.99]) {
      const next = pickNextSortingTeam(current, () => r);
      assert.notEqual(next.id, current);
    }
  }
});
