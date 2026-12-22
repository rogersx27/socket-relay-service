import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportTemplates as run } from '../../src/features/templates/daily-report/service.js';
import { records } from '../../src/features/templates/daily-report/fixtures.js';

test('dailyReportTemplates procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
