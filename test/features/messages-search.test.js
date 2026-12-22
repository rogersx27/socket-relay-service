import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchMessages as run } from '../../src/features/messages/search/service.js';
import { records } from '../../src/features/messages/search/fixtures.js';

test('searchMessages procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
