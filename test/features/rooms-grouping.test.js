import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingRooms as run } from '../../src/features/rooms/grouping/service.js';
import { records } from '../../src/features/rooms/grouping/fixtures.js';

test('groupingRooms procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
