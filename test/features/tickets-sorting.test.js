import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingTickets as run } from '../../src/features/tickets/sorting/service.js';
import { records } from '../../src/features/tickets/sorting/fixtures.js';

test('sortingTickets procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
