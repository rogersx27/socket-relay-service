import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryTemplates as run } from '../../src/features/templates/summary/service.js';
import { records } from '../../src/features/templates/summary/fixtures.js';

test('summaryTemplates procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
