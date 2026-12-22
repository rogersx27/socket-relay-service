import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchTemplates as run } from '../../src/features/templates/search/service.js';
import { records } from '../../src/features/templates/search/fixtures.js';

test('searchTemplates procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
