import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryTickets as run } from '../../src/features/tickets/summary/service.js';
import { records } from '../../src/features/tickets/summary/fixtures.js';

test('summaryTickets procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
