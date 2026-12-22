import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceSessions as run } from '../../src/features/sessions/balance/service.js';
import { records } from '../../src/features/sessions/balance/fixtures.js';

test('balanceSessions procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
