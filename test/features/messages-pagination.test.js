import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationMessages as run } from '../../src/features/messages/pagination/service.js';
import { records } from '../../src/features/messages/pagination/fixtures.js';

test('paginationMessages procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
