import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingDevices as run } from '../../src/features/devices/sorting/service.js';
import { records } from '../../src/features/devices/sorting/fixtures.js';

test('sortingDevices procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
