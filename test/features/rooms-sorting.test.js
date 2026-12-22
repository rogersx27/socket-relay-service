import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingRooms as run } from '../../src/features/rooms/sorting/service.js';
import { records } from '../../src/features/rooms/sorting/fixtures.js';

test('sortingRooms procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
