import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchRooms as run } from '../../src/features/rooms/search/service.js';
import { records } from '../../src/features/rooms/search/fixtures.js';

test('searchRooms procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
