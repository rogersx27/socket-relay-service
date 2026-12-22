import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryReports as run } from '../../src/features/reports/summary/service.js';
import { records } from '../../src/features/reports/summary/fixtures.js';

test('summaryReports procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
