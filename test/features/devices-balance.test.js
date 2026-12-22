import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceDevices as run } from '../../src/features/devices/balance/service.js';
import { records } from '../../src/features/devices/balance/fixtures.js';

test('balanceDevices procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
