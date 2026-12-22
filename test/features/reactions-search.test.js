import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchReactions as run } from '../../src/features/reactions/search/service.js';
import { records } from '../../src/features/reactions/search/fixtures.js';

test('searchReactions procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
