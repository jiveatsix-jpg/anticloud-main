import { describe, it, expect } from 'vitest';
import { getChordShape } from './chordShapes';
import type { ChordDiagramData } from '../types';

const ALL_ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const ALL_SUFFIXES = [
  '', 'm', '7', 'm7', 'maj7', 'sus4', 'sus2', 'dim', 'aug',
  '6', 'm6', '9', 'm9', 'maj9', 'add9', 'madd9', 'add11', 'madd11',
];

/**
 * Structural invariants every ChordDiagramData returned by getChordShape must
 * satisfy, regardless of which of the three lookup layers produced it.
 */
function assertValidChordShape(shape: ChordDiagramData, label: string) {
  expect(shape.frets, `${label}: frets`).toHaveLength(6);
  for (const fret of shape.frets) {
    const isValid = fret === 'x' || (Number.isInteger(fret) && (fret as number) >= 0);
    expect(isValid, `${label}: invalid fret value ${JSON.stringify(fret)}`).toBe(true);
  }

  if (shape.fingers) {
    expect(shape.fingers, `${label}: fingers`).toHaveLength(6);
    for (const finger of shape.fingers) {
      const isValid = finger === null || finger === undefined || (Number.isInteger(finger) && finger >= 0);
      expect(isValid, `${label}: invalid finger value ${JSON.stringify(finger)}`).toBe(true);
    }
  }

  if (shape.barre) {
    const { fret, fromString, toString } = shape.barre;
    expect(fromString, `${label}: barre.fromString in range`).toBeGreaterThanOrEqual(0);
    expect(toString, `${label}: barre.toString in range`).toBeLessThanOrEqual(5);
    expect(fromString, `${label}: barre.fromString <= toString`).toBeLessThanOrEqual(toString);
    expect(Number.isInteger(fret) && fret >= 0, `${label}: barre.fret is a valid fret`).toBe(true);

    // The barre's own fret must actually be reached by at least one string in
    // its span (otherwise there would be nothing for the barre to be doing).
    // Note: chords-db source data legitimately has other, independently
    // fretted (even lower-fret) notes inside a barre's string span -- e.g. a
    // partial-barre voicing with a finger reaching in front of it -- so we
    // don't require every string in the span to sit at-or-above the barre fret.
    const someStringAtBarreFret = shape.frets
      .slice(fromString, toString + 1)
      .some(f => f === fret);
    expect(someStringAtBarreFret, `${label}: barre fret is not actually reached by any string`).toBe(true);
  }
}

describe('getChordShape', () => {
  describe('layer 1: hand-verified CHORD_SHAPES (major/minor/dominant-7th)', () => {
    it('returns the exact hand-verified shape for C major', () => {
      expect(getChordShape('C')).toEqual({
        frets: ['x', 3, 2, 0, 1, 0],
        fingers: [null, 3, 2, null, 1, null],
      });
    });

    it('returns the exact hand-verified shape for A minor', () => {
      expect(getChordShape('Am')).toEqual({
        frets: ['x', 0, 2, 2, 1, 0],
        fingers: [null, null, 2, 3, 1, null],
      });
    });

    it('returns the exact hand-verified shape for G dominant 7th', () => {
      expect(getChordShape('G7')).toEqual({
        frets: [3, 2, 0, 0, 0, 1],
        fingers: [3, 2, null, null, null, 1],
      });
    });

    it('returns a barre shape with consistent barre metadata for F major', () => {
      const shape = getChordShape('F');
      expect(shape).toBeDefined();
      assertValidChordShape(shape!, 'F');
      expect(shape!.barre).toEqual({ fret: 1, fromString: 0, toString: 5 });
    });
  });

  describe('layer 2: chords-db lookups for other common suffixes', () => {
    it('resolves Dsus4 to the lowest-fret chords-db position', () => {
      const shape = getChordShape('Dsus4');
      expect(shape).toEqual({
        frets: ['x', 'x', 0, 2, 3, 3],
        fingers: [null, null, null, 1, 2, 3],
      });
      assertValidChordShape(shape!, 'Dsus4');
    });

    it('resolves Cadd9 to the lowest-fret chords-db position', () => {
      const shape = getChordShape('Cadd9');
      expect(shape).toEqual({
        frets: ['x', 3, 2, 0, 3, 0],
        fingers: [null, 2, 1, null, 3, null],
      });
      assertValidChordShape(shape!, 'Cadd9');
    });

    it('resolves Bbm7 via FLAT_TO_SHARP (A#) to a valid barre shape', () => {
      const shape = getChordShape('Bbm7');
      expect(shape).toEqual({
        frets: ['x', 1, 3, 1, 2, 1],
        fingers: [null, 1, 3, 1, 2, 1],
        barre: { fret: 1, fromString: 1, toString: 5 },
      });
      assertValidChordShape(shape!, 'Bbm7');
    });

    it('A#m7 (sharp spelling) resolves to the same shape as Bbm7 (flat spelling)', () => {
      expect(getChordShape('A#m7')).toEqual(getChordShape('Bbm7'));
    });
  });

  describe('layer 3: algorithmic fallback (generateChordShape) for add11/madd11', () => {
    it('generates a structurally valid shape for Gadd11', () => {
      const shape = getChordShape('Gadd11');
      expect(shape).toBeDefined();
      assertValidChordShape(shape!, 'Gadd11');
      // At least one string must actually be played.
      expect(shape!.frets.some(f => f !== 'x')).toBe(true);
    });

    it('generates a structurally valid shape for C#madd11', () => {
      const shape = getChordShape('C#madd11');
      expect(shape).toBeDefined();
      assertValidChordShape(shape!, 'C#madd11');
      expect(shape!.frets.some(f => f !== 'x')).toBe(true);
    });
  });

  describe('enharmonic equivalence (flats resolve via FLAT_TO_SHARP)', () => {
    const pairs: Array<[string, string]> = [
      ['Db', 'C#'],
      ['Eb', 'D#'],
      ['Gb', 'F#'],
      ['Ab', 'G#'],
      ['Bb', 'A#'],
    ];

    it.each(pairs)('%s major produces the same shape as %s major', (flat, sharp) => {
      expect(getChordShape(flat)).toEqual(getChordShape(sharp));
    });

    it.each(pairs)('%sm produces the same shape as %sm', (flat, sharp) => {
      expect(getChordShape(`${flat}m`)).toEqual(getChordShape(`${sharp}m`));
    });

    it('Dbadd9 (library layer) matches C#add9', () => {
      expect(getChordShape('Dbadd9')).toEqual(getChordShape('C#add9'));
    });

    it('Ebmadd11 (fallback layer) matches D#madd11', () => {
      expect(getChordShape('Ebmadd11')).toEqual(getChordShape('D#madd11'));
    });
  });

  describe('unparseable chord names', () => {
    it.each(['', 'H', 'Z9', '7', '#C', 'hello'])('returns undefined for %j without throwing', (input) => {
      expect(() => getChordShape(input)).not.toThrow();
      expect(getChordShape(input)).toBeUndefined();
    });
  });

  describe('exhaustive sweep across every root x every offered suffix', () => {
    for (const root of ALL_ROOTS) {
      for (const suffix of ALL_SUFFIXES) {
        const name = `${root}${suffix}`;
        it(`${name} is either undefined or a structurally valid shape`, () => {
          const shape = getChordShape(name);
          if (shape) assertValidChordShape(shape, name);
        });
      }
    }
  });
});
