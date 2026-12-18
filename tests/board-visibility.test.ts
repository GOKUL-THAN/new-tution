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

test('every public board has curriculum-specific descriptions for Classes 6-12', () => {
  const programmeNames: Record<string, RegExp> = {
    cbse: /\bCBSE\b/i,
    ib: /\bIB (?:MYP|Diploma Programme)\b/i,
    igcse: /\bCambridge\b/i,
  };

  for (const board of EDUCATION_BOARDS) {
    for (const classNumber of board.classes) {
      const description = board.classDescriptions?.[classNumber];
      assert.ok(description, `${board.menuName} should describe Class ${classNumber}`);
      assert.match(
        description,
        programmeNames[board.slug],
        `${board.menuName} Class ${classNumber} should name its curriculum`,
      );
      assert.equal(
        new Set(
          EDUCATION_BOARDS.map(
            (listedBoard) => listedBoard.classDescriptions?.[classNumber],
          ),
        ).size,
        EDUCATION_BOARDS.length,
        `Class ${classNumber} descriptions should be distinct across boards`,
      );
    }
  }
});
