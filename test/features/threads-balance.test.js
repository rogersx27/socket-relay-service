import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceThreads as run } from '../../src/features/threads/balance/service.js';
import { records } from '../../src/features/threads/balance/fixtures.js';

test('balanceThreads procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
