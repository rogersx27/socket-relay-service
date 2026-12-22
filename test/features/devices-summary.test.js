import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryDevices as run } from '../../src/features/devices/summary/service.js';
import { records } from '../../src/features/devices/summary/fixtures.js';

test('summaryDevices procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
