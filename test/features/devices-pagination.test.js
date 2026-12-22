import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationDevices as run } from '../../src/features/devices/pagination/service.js';
import { records } from '../../src/features/devices/pagination/fixtures.js';

test('paginationDevices procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
