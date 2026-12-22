import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingUsers as run } from '../../src/features/users/grouping/service.js';
import { records } from '../../src/features/users/grouping/fixtures.js';

test('groupingUsers procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
