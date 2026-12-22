import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportReactions as run } from '../../src/features/reactions/daily-report/service.js';
import { records } from '../../src/features/reactions/daily-report/fixtures.js';

test('dailyReportReactions procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
