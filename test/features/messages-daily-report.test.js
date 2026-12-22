import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportMessages as run } from '../../src/features/messages/daily-report/service.js';
import { records } from '../../src/features/messages/daily-report/fixtures.js';

test('dailyReportMessages procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
