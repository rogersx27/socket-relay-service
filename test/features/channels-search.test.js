import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchChannels as run } from '../../src/features/channels/search/service.js';
import { records } from '../../src/features/channels/search/fixtures.js';

test('searchChannels procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
