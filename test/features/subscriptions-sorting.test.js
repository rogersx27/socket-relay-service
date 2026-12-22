import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingSubscriptions as run } from '../../src/features/subscriptions/sorting/service.js';
import { records } from '../../src/features/subscriptions/sorting/fixtures.js';

test('sortingSubscriptions procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
