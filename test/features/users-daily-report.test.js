import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportUsers as run } from '../../src/features/users/daily-report/service.js';
import { records } from '../../src/features/users/daily-report/fixtures.js';

test('dailyReportUsers procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
