import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringChannels as run } from '../../src/features/channels/filtering/service.js';
import { records } from '../../src/features/channels/filtering/fixtures.js';

test('filteringChannels procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
