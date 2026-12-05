import assert from 'node:assert/strict';
import test from 'node:test';
import { EDUCATION_BOARDS, getBoardBySlug } from '../src/data/education/boards';

test('public board listings only include CBSE, IB, and IGCSE', () => {
  assert.deepEqual(
    EDUCATION_BOARDS.map(({ slug }) => slug),
    ['cbse', 'ib', 'igcse'],
  );
});

test('hidden boards are not available through direct profile lookup', () => {
  for (const slug of ['icse', 'isc', 'tn-state-board', 'tn-matriculation']) {
    assert.equal(getBoardBySlug(slug), undefined);
  }
});
