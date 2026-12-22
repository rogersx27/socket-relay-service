import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchDevices as run } from '../../src/features/devices/search/service.js';
import { records } from '../../src/features/devices/search/fixtures.js';

test('searchDevices procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
