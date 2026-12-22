import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveMessages as run } from '../../src/features/messages/archive/service.js';
import { records } from '../../src/features/messages/archive/fixtures.js';

test('archiveMessages procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
