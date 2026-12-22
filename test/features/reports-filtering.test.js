import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringReports as run } from '../../src/features/reports/filtering/service.js';
import { records } from '../../src/features/reports/filtering/fixtures.js';

test('filteringReports procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
