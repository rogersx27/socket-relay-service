import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveTickets as run } from '../../src/features/tickets/archive/service.js';
import { records } from '../../src/features/tickets/archive/fixtures.js';

test('archiveTickets procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
