import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceChannels as run } from '../../src/features/channels/balance/service.js';
import { records } from '../../src/features/channels/balance/fixtures.js';

test('balanceChannels procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
