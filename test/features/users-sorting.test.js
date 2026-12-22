import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingUsers as run } from '../../src/features/users/sorting/service.js';
import { records } from '../../src/features/users/sorting/fixtures.js';

test('sortingUsers procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
