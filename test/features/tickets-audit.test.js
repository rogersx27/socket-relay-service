import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditTickets as run } from '../../src/features/tickets/audit/service.js';
import { records } from '../../src/features/tickets/audit/fixtures.js';

test('auditTickets procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
