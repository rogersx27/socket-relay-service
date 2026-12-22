import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingMessages as run } from '../../src/features/messages/sorting/service.js';
import { records } from '../../src/features/messages/sorting/fixtures.js';

test('sortingMessages procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
