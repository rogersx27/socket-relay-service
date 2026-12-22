import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingChannels as run } from '../../src/features/channels/sorting/service.js';
import { records } from '../../src/features/channels/sorting/fixtures.js';

test('sortingChannels procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
