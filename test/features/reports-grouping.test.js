import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingReports as run } from '../../src/features/reports/grouping/service.js';
import { records } from '../../src/features/reports/grouping/fixtures.js';

test('groupingReports procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
