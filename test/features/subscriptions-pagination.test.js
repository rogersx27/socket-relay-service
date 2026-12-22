import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationSubscriptions as run } from '../../src/features/subscriptions/pagination/service.js';
import { records } from '../../src/features/subscriptions/pagination/fixtures.js';

test('paginationSubscriptions procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
