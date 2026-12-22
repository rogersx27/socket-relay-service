import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationReports as run } from '../../src/features/reports/pagination/service.js';
import { records } from '../../src/features/reports/pagination/fixtures.js';

test('paginationReports procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
