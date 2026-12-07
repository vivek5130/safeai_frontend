import test from 'node:test';
import assert from 'node:assert/strict';
import { filterDailyRows, parseLocalDate, toIsoLocalDate } from '../src/features/dashboard/dateRange.js';

test('parses leap days as local calendar dates and serializes without timezone drift', () => {
  const date = parseLocalDate('2024-02-29');
  assert.ok(date instanceof Date);
  assert.equal(date.getFullYear(), 2024);
  assert.equal(date.getMonth(), 1);
  assert.equal(date.getDate(), 29);
  assert.equal(toIsoLocalDate(date), '2024-02-29');
});

test('rejects malformed and impossible dates instead of normalizing them', () => {
  assert.equal(parseLocalDate('2026-02-29'), undefined);
  assert.equal(parseLocalDate('2026-2-09'), undefined);
  assert.equal(parseLocalDate('2026-13-01'), undefined);
});

test('returns an empty query value for a missing or invalid date', () => {
  assert.equal(toIsoLocalDate(undefined), '');
  assert.equal(toIsoLocalDate(new Date(Number.NaN)), '');
});

test('keeps chart points inside the inclusive selected date range', () => {
  const daily = [
    { date: '2026-10-04', requests: 4 },
    { date: '2026-10-05', requests: 5 },
    { date: '2026-10-06', requests: 6 },
    { date: '2026-10-10', requests: 10 },
    { date: '2026-10-11', requests: 11 }
  ];
  assert.deepEqual(filterDailyRows(daily, '2026-10-05', '2026-10-10'), daily.slice(1, 4));
});

test('supports open-ended chart ranges', () => {
  const daily = [{ date: '2026-10-04' }, { date: '2026-10-05' }, { date: '2026-10-06' }];
  assert.deepEqual(filterDailyRows(daily, '2026-10-05', ''), daily.slice(1));
  assert.deepEqual(filterDailyRows(daily, '', '2026-10-05'), daily.slice(0, 2));
});
