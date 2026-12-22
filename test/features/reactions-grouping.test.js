import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingReactions as run } from '../../src/features/reactions/grouping/service.js';
import { records } from '../../src/features/reactions/grouping/fixtures.js';

test('groupingReactions procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
