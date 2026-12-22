import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingTickets as run } from '../../src/features/tickets/grouping/service.js';
import { records } from '../../src/features/tickets/grouping/fixtures.js';

test('groupingTickets procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
