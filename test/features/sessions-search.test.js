import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchSessions as run } from '../../src/features/sessions/search/service.js';
import { records } from '../../src/features/sessions/search/fixtures.js';

test('searchSessions procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
