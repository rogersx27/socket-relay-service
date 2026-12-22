import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingReports as run } from '../../src/features/reports/sorting/service.js';
import { records } from '../../src/features/reports/sorting/fixtures.js';

test('sortingReports procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
