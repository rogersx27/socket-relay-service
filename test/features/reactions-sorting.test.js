import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingReactions as run } from '../../src/features/reactions/sorting/service.js';
import { records } from '../../src/features/reactions/sorting/fixtures.js';

test('sortingReactions procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
