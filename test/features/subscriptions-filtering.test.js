import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringSubscriptions as run } from '../../src/features/subscriptions/filtering/service.js';
import { records } from '../../src/features/subscriptions/filtering/fixtures.js';

test('filteringSubscriptions procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
