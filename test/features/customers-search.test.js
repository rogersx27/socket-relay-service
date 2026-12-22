import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchCustomers as run } from '../../src/features/customers/search/service.js';
import { records } from '../../src/features/customers/search/fixtures.js';

test('searchCustomers procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
