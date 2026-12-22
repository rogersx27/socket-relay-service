import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveChannels as run } from '../../src/features/channels/archive/service.js';
import { records } from '../../src/features/channels/archive/fixtures.js';

test('archiveChannels procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
