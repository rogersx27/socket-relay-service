import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringTickets as run } from '../../src/features/tickets/filtering/service.js';
import { records } from '../../src/features/tickets/filtering/fixtures.js';

test('filteringTickets procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
