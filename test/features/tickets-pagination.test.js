import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationTickets as run } from '../../src/features/tickets/pagination/service.js';
import { records } from '../../src/features/tickets/pagination/fixtures.js';

test('paginationTickets procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
