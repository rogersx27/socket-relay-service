import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingChannels as run } from '../../src/features/channels/grouping/service.js';
import { records } from '../../src/features/channels/grouping/fixtures.js';

test('groupingChannels procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
