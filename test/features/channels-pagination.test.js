import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationChannels as run } from '../../src/features/channels/pagination/service.js';
import { records } from '../../src/features/channels/pagination/fixtures.js';

test('paginationChannels procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
