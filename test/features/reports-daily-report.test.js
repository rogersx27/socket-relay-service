import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportReports as run } from '../../src/features/reports/daily-report/service.js';
import { records } from '../../src/features/reports/daily-report/fixtures.js';

test('dailyReportReports procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
