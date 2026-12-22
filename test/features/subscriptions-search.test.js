import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchSubscriptions as run } from '../../src/features/subscriptions/search/service.js';
import { records } from '../../src/features/subscriptions/search/fixtures.js';

test('searchSubscriptions procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
