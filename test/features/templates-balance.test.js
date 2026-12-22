import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceTemplates as run } from '../../src/features/templates/balance/service.js';
import { records } from '../../src/features/templates/balance/fixtures.js';

test('balanceTemplates procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
