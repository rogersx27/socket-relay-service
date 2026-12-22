import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportThreads as run } from '../../src/features/threads/daily-report/service.js';
import { records } from '../../src/features/threads/daily-report/fixtures.js';

test('dailyReportThreads procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
