import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryChannels as run } from '../../src/features/channels/summary/service.js';
import { records } from '../../src/features/channels/summary/fixtures.js';

test('summaryChannels procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
