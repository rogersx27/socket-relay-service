import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveSessions as run } from '../../src/features/sessions/archive/service.js';
import { records } from '../../src/features/sessions/archive/fixtures.js';

test('archiveSessions procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
