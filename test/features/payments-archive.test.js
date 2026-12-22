import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archivePayments as run } from '../../src/features/payments/archive/service.js';
import { records } from '../../src/features/payments/archive/fixtures.js';

test('archivePayments procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archivePayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
