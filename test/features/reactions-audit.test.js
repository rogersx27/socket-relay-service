import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditReactions as run } from '../../src/features/reactions/audit/service.js';
import { records } from '../../src/features/reactions/audit/fixtures.js';

test('auditReactions procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
