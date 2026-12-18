import assert from 'node:assert/strict';
import test from 'node:test';
import { getLanguageProfile, LANGUAGE_PROFILES } from '../src/data/languages';

test('public language profiles only include the remaining language programmes', () => {
  assert.deepEqual(
    LANGUAGE_PROFILES.map(({ slug }) => slug),
    ['japanese', 'german', 'french'],
  );
});

test('hidden language programmes are not available through direct profile lookup', () => {
  assert.equal(getLanguageProfile('english'), undefined);
  assert.equal(getLanguageProfile('tamil'), undefined);
});
