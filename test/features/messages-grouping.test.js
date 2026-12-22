import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingMessages as run } from '../../src/features/messages/grouping/service.js';
import { records } from '../../src/features/messages/grouping/fixtures.js';

test('groupingMessages procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
