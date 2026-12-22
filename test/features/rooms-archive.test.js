import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveRooms as run } from '../../src/features/rooms/archive/service.js';
import { records } from '../../src/features/rooms/archive/fixtures.js';

test('archiveRooms procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
