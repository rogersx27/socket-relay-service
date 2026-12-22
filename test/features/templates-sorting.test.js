import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingTemplates as run } from '../../src/features/templates/sorting/service.js';
import { records } from '../../src/features/templates/sorting/fixtures.js';

test('sortingTemplates procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
