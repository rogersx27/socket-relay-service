import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceMessages as run } from '../../src/features/messages/balance/service.js';
import { records } from '../../src/features/messages/balance/fixtures.js';

test('balanceMessages procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
