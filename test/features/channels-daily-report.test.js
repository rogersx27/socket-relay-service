import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportChannels as run } from '../../src/features/channels/daily-report/service.js';
import { records } from '../../src/features/channels/daily-report/fixtures.js';

test('dailyReportChannels procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
