import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceUsers as run } from '../../src/features/users/balance/service.js';
import { records } from '../../src/features/users/balance/fixtures.js';

test('balanceUsers procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
