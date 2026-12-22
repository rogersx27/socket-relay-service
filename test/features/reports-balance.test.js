import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceReports as run } from '../../src/features/reports/balance/service.js';
import { records } from '../../src/features/reports/balance/fixtures.js';

test('balanceReports procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
