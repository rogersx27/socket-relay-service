import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchUsers as run } from '../../src/features/users/search/service.js';
import { records } from '../../src/features/users/search/fixtures.js';

test('searchUsers procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
