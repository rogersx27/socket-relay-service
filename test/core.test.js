import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRelayService } from '../src/relay/relayService.js';
import { createRepository } from '../src/shared/createRepository.js';
import { reconcile } from '../src/billing/reconciliationService.js';

test('publica y recupera el historial de una sala', () => {
  const relay = createRelayService({ repository: createRepository() });
  relay.publish({ room: 'general', author: 'ana', body: ' hola ' });
  assert.equal(relay.history('general')[0].body, 'hola');
});

test('marca como cuadrado un cliente al día', () => {
  const entries = [{ customerId: 'c-1', amount: 100 }];
  assert.equal(reconcile({ invoices: entries, payments: entries })[0].balanced, true);
});
