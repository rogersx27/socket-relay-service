import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveReports as run } from '../../src/features/reports/archive/service.js';
import { records } from '../../src/features/reports/archive/fixtures.js';

test('archiveReports procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
