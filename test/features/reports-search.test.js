import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchReports as run } from '../../src/features/reports/search/service.js';
import { records } from '../../src/features/reports/search/fixtures.js';

test('searchReports procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
