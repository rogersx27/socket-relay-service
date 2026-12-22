import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceRooms as run } from '../../src/features/rooms/balance/service.js';
import { records } from '../../src/features/rooms/balance/fixtures.js';

test('balanceRooms procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
