import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationAlerts as run } from '../../src/features/alerts/pagination/service.js';
import { records } from '../../src/features/alerts/pagination/fixtures.js';

test('paginationAlerts procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
