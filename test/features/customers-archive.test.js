import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveCustomers as run } from '../../src/features/customers/archive/service.js';
import { records } from '../../src/features/customers/archive/fixtures.js';

test('archiveCustomers procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
