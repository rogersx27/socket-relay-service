import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceTickets as run } from '../../src/features/tickets/balance/service.js';
import { records } from '../../src/features/tickets/balance/fixtures.js';

test('balanceTickets procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
