import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchAlerts as run } from '../../src/features/alerts/search/service.js';
import { records } from '../../src/features/alerts/search/fixtures.js';

test('searchAlerts procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
