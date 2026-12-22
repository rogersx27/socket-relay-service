import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportAlerts as run } from '../../src/features/alerts/daily-report/service.js';
import { records } from '../../src/features/alerts/daily-report/fixtures.js';

test('dailyReportAlerts procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
