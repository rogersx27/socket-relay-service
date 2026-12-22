import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingSubscriptions as run } from '../../src/features/subscriptions/grouping/service.js';
import { records } from '../../src/features/subscriptions/grouping/fixtures.js';

test('groupingSubscriptions procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
