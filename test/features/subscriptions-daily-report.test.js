import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportSubscriptions as run } from '../../src/features/subscriptions/daily-report/service.js';
import { records } from '../../src/features/subscriptions/daily-report/fixtures.js';

test('dailyReportSubscriptions procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
