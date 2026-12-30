import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyMessages } from '../lib/tennis.js';
test('separates sets from the current game', () => {
  const { messages } = JSON.parse(readFileSync(new URL('../sample-data/tennis.json', import.meta.url)));
  const m = applyMessages(new Map(), messages).get('DEMO-T1');
  assert.equal(m.sets.length, 2);
  assert.deepEqual(m.points, { home: '30', away: '15' });
  assert.equal(m.homeSets, 1);
});
