import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationUsers as run } from '../../src/features/users/pagination/service.js';
import { records } from '../../src/features/users/pagination/fixtures.js';

test('paginationUsers procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
