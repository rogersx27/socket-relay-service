import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceReactions as run } from '../../src/features/reactions/balance/service.js';
import { records } from '../../src/features/reactions/balance/fixtures.js';

test('balanceReactions procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
