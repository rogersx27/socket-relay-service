import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationRooms as run } from '../../src/features/rooms/pagination/service.js';
import { records } from '../../src/features/rooms/pagination/fixtures.js';

test('paginationRooms procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
